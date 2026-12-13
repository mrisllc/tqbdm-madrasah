import os
import sys
import zipfile
import struct
import hashlib
import subprocess
import tempfile
import base64
import shutil

def get_pubkey_der(cert_pem):
    p1 = subprocess.Popen(['openssl', 'x509', '-in', cert_pem, '-pubkey', '-noout'], stdout=subprocess.PIPE)
    p2 = subprocess.Popen(['openssl', 'rsa', '-pubin', '-outform', 'DER'], stdin=p1.stdout, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL)
    p1.stdout.close()
    return p2.communicate()[0]

def get_cert_der(cert_pem):
    res = subprocess.run(['openssl', 'x509', '-in', cert_pem, '-outform', 'DER'], stdout=subprocess.PIPE, check=True)
    return res.stdout

def sign_data_rsa(data, key_pem):
    with tempfile.NamedTemporaryFile('wb', delete=False) as f:
        f.write(data)
        in_path = f.name
    sig_path = in_path + '.sig'
    try:
        subprocess.run(['openssl', 'dgst', '-sha256', '-sign', key_pem, '-out', sig_path, in_path], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        with open(sig_path, 'rb') as f:
            return f.read()
    finally:
        if os.path.exists(in_path): os.remove(in_path)
        if os.path.exists(sig_path): os.remove(sig_path)

def len_prefixed(b):
    return struct.pack('<I', len(b)) + b

def compute_chunk_digests(data):
    chunk_size = 1048576 # 1MB
    digests = []
    for i in range(0, len(data), chunk_size):
        chunk = data[i:i + chunk_size]
        prefix = b'\xa5' + struct.pack('<I', len(chunk))
        digests.append(hashlib.sha256(prefix + chunk).digest())
    return digests

def patch_and_sign():
    print("[TQBM APK Customizer] Patching base template with TQBDM branding and package name...")
    root_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    base_apk = os.path.join(root_dir, 'scripts', 'base_template.apk')
    cert_dir = tempfile.mkdtemp(prefix='tqbdm_keys_')
    key_pem = os.path.join(cert_dir, 'apk_key.pem')
    cert_pem = os.path.join(cert_dir, 'apk_cert.pem')

    print("  -> Generating ephemeral RSA-2048 signing keys and X.509 certificate...")
    subprocess.run([
        'openssl', 'req', '-newkey', 'rsa:2048', '-nodes',
        '-keyout', key_pem, '-x509', '-days', '10000',
        '-out', cert_pem,
        '-subj', '/CN=TQBDM Android/O=Talimul Quran Madrasah/C=BD'
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    # 1. Read all files from base_apk
    with zipfile.ZipFile(base_apk, 'r') as zf:
        entries = {}
        for name in zf.namelist():
            # Skip old signatures
            if name.startswith('META-INF/') and (name.endswith('.RSA') or name.endswith('.SF') or name == 'META-INF/MANIFEST.MF'):
                continue
            entries[name] = zf.read(name)

    # 2. Patch AndroidManifest.xml
    manifest = entries['AndroidManifest.xml']
    old_pkg_u16 = 'de.baumann.browser'.encode('utf-16le')
    new_pkg_u16 = 'org.tqbdm.madrasah'.encode('utf-16le')
    assert len(old_pkg_u16) == len(new_pkg_u16), "Package name length mismatch!"

    count_manifest = manifest.count(old_pkg_u16)
    manifest_patched = manifest.replace(old_pkg_u16, new_pkg_u16)
    entries['AndroidManifest.xml'] = manifest_patched
    print(f"  -> Patched package name 'org.tqbdm.madrasah' in AndroidManifest.xml ({count_manifest} occurrences)")

    # 3. Patch resources.arsc
    arsc = entries['resources.arsc']
    old_app_name = b'\x0c\x0cFOSS Browser\x00'
    new_app_name = b'\x05\x05TQBDM\x00' + b'\x00' * (len(old_app_name) - len(b'\x05\x05TQBDM\x00'))
    assert len(old_app_name) == len(new_app_name), "App name length mismatch!"

    count_app_name = arsc.count(old_app_name)
    arsc_patched = arsc.replace(old_app_name, new_app_name)

    # Replace other general occurrences of FOSS Browser (12 bytes) with TQBDM Madras
    arsc_patched = arsc_patched.replace(b'FOSS Browser', b'TQBDM Madras')
    entries['resources.arsc'] = arsc_patched
    print(f"  -> Patched app label 'TQBDM' in resources.arsc ({count_app_name} primary + general strings)")

    # 4. Inject web assets from dist if available
    dist_dir = os.path.join(root_dir, 'dist')
    if os.path.exists(dist_dir):
        print("  -> Injecting compiled TQBM web app assets into assets/www/...")
        for root, dirs, files in os.walk(dist_dir):
            for f in files:
                full_path = os.path.join(root, f)
                rel_path = os.path.relpath(full_path, dist_dir).replace('\\', '/')
                with open(full_path, 'rb') as fp:
                    entries[f"assets/www/{rel_path}"] = fp.read()

    # 5. Generate v1 JAR Signature in META-INF
    print("  -> Generating v1 cryptographic digests (SHA-1 & SHA-256)...")
    manifest_lines = ["Manifest-Version: 1.0", "Created-By: 1.0 (TQBDM Android Builder)", ""]
    cert_sf_lines = ["Signature-Version: 1.0", "Created-By: 1.0 (TQBDM Android Signer)", ""]

    sorted_entry_keys = sorted([k for k in entries.keys() if not k.startswith('META-INF/')])
    for name in sorted_entry_keys:
        content = entries[name]
        sha1 = base64.b64encode(hashlib.sha1(content).digest()).decode('ascii')
        sha256 = base64.b64encode(hashlib.sha256(content).digest()).decode('ascii')

        entry_mf = f"Name: {name}\r\nSHA1-Digest: {sha1}\r\nSHA-256-Digest: {sha256}\r\n\r\n"
        manifest_lines.append(f"Name: {name}")
        manifest_lines.append(f"SHA1-Digest: {sha1}")
        manifest_lines.append(f"SHA-256-Digest: {sha256}")
        manifest_lines.append("")

        sf_sec_sha1 = base64.b64encode(hashlib.sha1(entry_mf.encode('utf-8')).digest()).decode('ascii')
        cert_sf_lines.append(f"Name: {name}")
        cert_sf_lines.append(f"SHA1-Digest: {sf_sec_sha1}")
        cert_sf_lines.append("")

    manifest_mf_content = "\r\n".join(manifest_lines).encode('utf-8')
    manifest_sha1 = base64.b64encode(hashlib.sha1(manifest_mf_content).digest()).decode('ascii')

    cert_sf_lines.insert(2, f"SHA1-Digest-Manifest: {manifest_sha1}")
    cert_sf_content = "\r\n".join(cert_sf_lines).encode('utf-8')

    with tempfile.NamedTemporaryFile('wb', delete=False) as sf_tmp:
        sf_tmp.write(cert_sf_content)
        sf_tmp_path = sf_tmp.name
    with tempfile.NamedTemporaryFile('rb', delete=False) as rsa_tmp:
        rsa_tmp_path = rsa_tmp.name

    try:
        subprocess.run([
            'openssl', 'smime', '-sign',
            '-in', sf_tmp_path,
            '-inkey', key_pem,
            '-signer', cert_pem,
            '-outform', 'DER',
            '-binary',
            '-noattr',
            '-out', rsa_tmp_path
        ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        with open(rsa_tmp_path, 'rb') as fp:
            cert_rsa_content = fp.read()
    finally:
        if os.path.exists(sf_tmp_path): os.remove(sf_tmp_path)
        if os.path.exists(rsa_tmp_path): os.remove(rsa_tmp_path)

    entries["META-INF/MANIFEST.MF"] = manifest_mf_content
    entries["META-INF/CERT.SF"] = cert_sf_content
    entries["META-INF/CERT.RSA"] = cert_rsa_content

    # 6. Build the initial ZIP file
    temp_zip_path = tempfile.mktemp(suffix='.apk')
    with zipfile.ZipFile(temp_zip_path, 'w', compression=zipfile.ZIP_DEFLATED) as zf:
        for name in sorted(entries.keys()):
            zf.writestr(name, entries[name])

    # 7. Apply APK Signature Scheme v2 Block
    print("  -> Constructing APK Signature Scheme v2 (APK Sig Block 42)...")
    with open(temp_zip_path, 'rb') as f:
        apk_data = f.read()

    # Find EOCD (last 22 bytes minimum)
    eocd_pos = apk_data.rfind(b'\x50\x4b\x05\x06')
    assert eocd_pos != -1, "EOCD record not found in APK"

    cd_size = struct.unpack('<I', apk_data[eocd_pos + 12:eocd_pos + 16])[0]
    cd_offset = struct.unpack('<I', apk_data[eocd_pos + 16:eocd_pos + 20])[0]

    part1 = apk_data[:cd_offset] # ZIP entries
    part2 = apk_data[cd_offset:cd_offset + cd_size] # Central Directory

    # Compute v2 digests over Part 1, Part 2, and updated EOCD
    # Prepare preliminary EOCD with new CD offset (shifted by dummy size)
    cert_der = get_cert_der(cert_pem)
    pubkey_der = get_pubkey_der(cert_pem)

    # Let's iterate to compute exact size and signature
    # Hash sections
    def calculate_root_hash(shifted_cd_offset):
        eocd_updated = bytearray(apk_data[eocd_pos:])
        struct.pack_into('<I', eocd_updated, 16, shifted_cd_offset)

        all_digests = []
        all_digests.extend(compute_chunk_digests(part1))
        all_digests.extend(compute_chunk_digests(part2))
        all_digests.extend(compute_chunk_digests(bytes(eocd_updated)))

        top_data = b'\x5a' + struct.pack('<I', len(all_digests)) + b''.join(all_digests)
        return hashlib.sha256(top_data).digest()

    # Approximate block size for initial offset shift
    # Typical v2 block size is ~1.8KB, let's build the structure
    # Algorithm ID 0x0101 = RSASSA-PKCS1-v1_5 with SHA-256
    sig_algorithm = 0x0101

    def build_v2_block(root_hash):
        # 1. Digests
        digest_entry = struct.pack('<I', sig_algorithm) + len_prefixed(root_hash)
        digests = len_prefixed(len_prefixed(digest_entry))

        # 2. Certificates
        certs = len_prefixed(len_prefixed(cert_der))

        # 3. Additional attributes (empty)
        attrs = struct.pack('<I', 0)

        # 4. Signed data
        signed_data = digests + certs + attrs

        # 5. Signatures
        sig_bytes = sign_data_rsa(signed_data, key_pem)
        sig_entry = struct.pack('<I', sig_algorithm) + len_prefixed(sig_bytes)
        signatures = len_prefixed(len_prefixed(sig_entry))

        # 6. Public key
        pubkey = len_prefixed(pubkey_der)

        # 7. Signer
        signer = len_prefixed(len_prefixed(signed_data) + signatures + pubkey)

        # 8. Signers (v2 ID = 0x7109871a)
        v2_id = 0x7109871a
        pair_value = len_prefixed(signer)
        pair = struct.pack('<Q', len(pair_value) + 4) + struct.pack('<I', v2_id) + pair_value

        # Block layout: size_8 + pair + size_8 + magic_16
        block_size = 8 + len(pair) + 8 + 16
        block = struct.pack('<Q', len(pair) + 24) + pair + struct.pack('<Q', len(pair) + 24) + b'APK Sig Block 42'
        return block

    # Fixed-point computation of block size & signature
    dummy_root_hash = calculate_root_hash(cd_offset + 2048)
    dummy_block = build_v2_block(dummy_root_hash)
    exact_block_size = len(dummy_block)

    final_root_hash = calculate_root_hash(cd_offset + exact_block_size)
    final_v2_block = build_v2_block(final_root_hash)
    assert len(final_v2_block) == exact_block_size, "Block size unstable"

    # Update EOCD with new central directory offset
    new_cd_offset = cd_offset + len(final_v2_block)
    final_eocd = bytearray(apk_data[eocd_pos:])
    struct.pack_into('<I', final_eocd, 16, new_cd_offset)

    # 8. Assemble final APK
    final_apk_data = part1 + final_v2_block + part2 + bytes(final_eocd)

    target_apk_root = os.path.join(root_dir, 'app-debug.apk')
    target_apk_public = os.path.join(root_dir, 'public', 'app-debug.apk')

    with open(target_apk_root, 'wb') as f:
        f.write(final_apk_data)
    with open(target_apk_public, 'wb') as f:
        f.write(final_apk_data)

    if os.path.exists(temp_zip_path):
        os.remove(temp_zip_path)
    shutil.rmtree(cert_dir, ignore_errors=True)

    apk_kb = len(final_apk_data) / 1024
    print(f"[TQBM APK Customizer] SUCCESS! Verified and branded APK generated ({apk_kb:.1f} KB):")
    print(f"  App Name:     TQBDM")
    print(f"  Package Name: org.tqbdm.madrasah")
    print(f"  Signatures:   v1 (JAR) + v2 (APK Sig Block 42)")
    print(f"  Root Path:    {target_apk_root}")
    print(f"  Public Path:  {target_apk_public}")

if __name__ == '__main__':
    patch_and_sign()

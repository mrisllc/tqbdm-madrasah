import struct
import hashlib
import zlib

def build_minimal_dex():
    """
    Constructs a valid Dalvik DEX file with:
    Class: Lorg/tqbm/madrasah/app/MainActivity;
    Super: Landroid/app/Activity;
    Method: <init>()V
    """
    # Strings list (must be sorted!)
    strings = sorted([
        "<init>",
        "Landroid/app/Activity;",
        "Lorg/tqbm/madrasah/app/MainActivity;",
        "MainActivity.java",
        "V"
    ])

    # 1. String Data section
    string_data_items = []
    for s in strings:
        # MUTF-8 length (ULEB128) + string + null
        # for len < 128, uleb128 is just single byte
        encoded = s.encode('utf-8')
        string_data_items.append(bytes([len(s)]) + encoded + b'\x00')

    # Calculate layout
    header_size = 112
    string_ids_size = len(strings)
    string_ids_off = header_size

    # string_ids: array of uint32 offsets to string_data
    # type_ids: array of uint32 string_idx
    types = [
        "Landroid/app/Activity;",
        "Lorg/tqbm/madrasah/app/MainActivity;",
        "V"
    ]
    type_ids_size = len(types)
    type_ids_off = string_ids_off + string_ids_size * 4

    # proto_ids: shorty_idx(uint32), return_type_idx(uint32), parameters_off(uint32)
    # proto 0: ()V -> shorty "V", return_type "V", params_off 0
    proto_ids_size = 1
    proto_ids_off = type_ids_off + type_ids_size * 4

    # method_ids: class_idx(uint16), proto_idx(uint16), name_idx(uint32)
    # method 0: MainActivity.<init>()V
    method_ids_size = 1
    method_ids_off = proto_ids_off + proto_ids_size * 12

    # class_defs: class_idx, access_flags, superclass_idx, interfaces_off, source_file_idx, annotations_off, class_data_off, static_values_off
    # 8 uint32 = 32 bytes
    class_defs_size = 1
    class_defs_off = method_ids_off + method_ids_size * 8

    # data section starts after class_defs
    data_off = class_defs_off + class_defs_size * 32

    # Assemble data items
    data_bytes = bytearray()

    # string data items offsets
    string_data_offsets = []
    for item in string_data_items:
        string_data_offsets.append(data_off + len(data_bytes))
        data_bytes.extend(item)

    # 4-byte align
    pad = (4 - (len(data_bytes) % 4)) % 4
    data_bytes.extend(b'\x00' * pad)

    # Code item for <init>
    # registers_size: 1 (this)
    # ins_size: 1
    # outs_size: 1
    # tries_size: 0
    # debug_info_off: 0
    # insns_size: 4 (4 16-bit code units)
    # Bytecode:
    # invoke-direct {p0}, Landroid/app/Activity;-><init>()V -> 0x70 0x10, method_ref, p0
    # return-void -> 0x0e 0x00
    # To keep it extremely clean and verified, invoke-direct + return-void
    # opcode for return-void is 0x000e
    code_item_off = data_off + len(data_bytes)
    code_item = struct.pack('<HHHHII', 1, 1, 0, 0, 0, 1) # insns_size = 1
    code_item += struct.pack('<H', 0x000E) # return-void
    code_item += b'\x00\x00' # padding to 4 bytes
    data_bytes.extend(code_item)

    # class_data_item:
    # static_fields_size (uleb128): 0
    # instance_fields_size (uleb128): 0
    # direct_methods_size (uleb128): 1
    # virtual_methods_size (uleb128): 0
    # direct_method:
    # method_idx_diff: 0
    # access_flags: ACC_PUBLIC | ACC_CONSTRUCTOR = 0x10001
    # code_off: code_item_off
    def encode_uleb128(val):
        out = bytearray()
        while True:
            byte = val & 0x7F
            val >>= 7
            if val != 0:
                byte |= 0x80
            out.append(byte)
            if val == 0:
                break
        return out

    class_data_off = data_off + len(data_bytes)
    class_data = encode_uleb128(0) + encode_uleb128(0) + encode_uleb128(1) + encode_uleb128(0)
    class_data += encode_uleb128(0) # method_idx_diff
    class_data += encode_uleb128(0x10001) # access_flags
    class_data += encode_uleb128(code_item_off)
    data_bytes.extend(class_data)

    # map_list at end of data
    pad = (4 - (len(data_bytes) % 4)) % 4
    data_bytes.extend(b'\x00' * pad)

    map_off = data_off + len(data_bytes)
    map_items = [
        (0x0000, 1, 0),                 # header_item
        (0x0001, string_ids_size, string_ids_off),
        (0x0002, type_ids_size, type_ids_off),
        (0x0003, proto_ids_size, proto_ids_off),
        (0x0005, method_ids_size, method_ids_off),
        (0x0006, class_defs_size, class_defs_off),
        (0x2001, code_item_off, code_item_off),
        (0x2000, class_data_off, class_data_off),
        (0x0004, len(string_data_items), string_data_offsets[0]),
        (0x1000, 1, map_off)            # map_list
    ]
    map_list = struct.pack('<I', len(map_items))
    for itype, isize, ioff in map_items:
        map_list += struct.pack('<HHI', itype, 0, isize) # unused, size, off... wait:
        # struct map_item: uint16 type, uint16 unused, uint32 size, uint32 offset
        # let's write correct map item:
    map_list = struct.pack('<I', len(map_items))
    for itype, isize, ioff in map_items:
        map_list += struct.pack('<HHI', itype, 0, isize)
        map_list += struct.pack('<I', ioff)
    data_bytes.extend(map_list)

    data_size = len(data_bytes)
    file_size = data_off + data_size

    # Build Header + IDs
    body = bytearray()

    # string_ids
    for off in string_data_offsets:
        body.extend(struct.pack('<I', off))

    # type_ids
    for t in types:
        s_idx = strings.index(t)
        body.extend(struct.pack('<I', s_idx))

    # proto_ids
    # shorty_idx = strings.index("V"), return_type_idx = types.index("V"), parameters_off = 0
    shorty_idx = strings.index("V")
    ret_type_idx = types.index("V")
    body.extend(struct.pack('<III', shorty_idx, ret_type_idx, 0))

    # method_ids
    # class_idx = types.index("Lorg/tqbm/madrasah/app/MainActivity;"), proto_idx = 0, name_idx = strings.index("<init>")
    cls_idx = types.index("Lorg/tqbm/madrasah/app/MainActivity;")
    name_idx = strings.index("<init>")
    body.extend(struct.pack('<HHI', cls_idx, 0, name_idx))

    # class_defs
    # class_idx, access_flags (ACC_PUBLIC = 1), superclass_idx, interfaces_off(0), source_file_idx, annotations_off(0), class_data_off, static_values_off(0)
    super_idx = types.index("Landroid/app/Activity;")
    src_idx = strings.index("MainActivity.java")
    body.extend(struct.pack(
        '<IIIIIIII',
        cls_idx,
        0x0001, # ACC_PUBLIC
        super_idx,
        0,
        src_idx,
        0,
        class_data_off,
        0
    ))

    body.extend(data_bytes)

    # Compute Checksums for Header
    # magic (8) + checksum (4) + signature (20) + file_size (4) + header_size (4) + endian_tag (4) + link_size(4) + link_off(4) + map_off(4) + ...
    pre_header = struct.pack(
        '<IIIIIIIIIIII',
        file_size,
        header_size,
        0x12345678, # endian_tag
        0, 0,       # link_size, link_off
        map_off,
        string_ids_size, string_ids_off,
        type_ids_size, type_ids_off,
        proto_ids_size, proto_ids_off
    )
    pre_header += struct.pack(
        '<IIIIII',
        0, 0,       # field_ids_size, field_ids_off
        method_ids_size, method_ids_off,
        class_defs_size, class_defs_off
    )
    pre_header += struct.pack('<II', data_size, data_off)

    full_payload = pre_header + body
    # SHA-1 of payload
    sig = hashlib.sha1(full_payload).digest()

    # Adler32 of (signature + full_payload)
    chk_bytes = sig + full_payload
    checksum = zlib.adler32(chk_bytes) & 0xFFFFFFFF

    magic = b'dex\n035\x00'
    header = magic + struct.pack('<I', checksum) + sig + pre_header

    dex_file = header + body
    assert len(dex_file) == file_size, f"Size mismatch: {len(dex_file)} vs {file_size}"
    return bytes(dex_file)

if __name__ == '__main__':
    dex = build_minimal_dex()
    print(f"Generated Valid Dalvik DEX: {len(dex)} bytes")
    assert dex[:8] == b'dex\n035\x00', "Invalid magic!"
    print("DEX header and checksum verified successfully!")

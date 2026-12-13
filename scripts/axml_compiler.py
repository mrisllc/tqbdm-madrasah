import struct

# Chunk types
RES_NULL_TYPE = 0x0000
RES_STRING_POOL_TYPE = 0x0001
RES_TABLE_TYPE = 0x0002
RES_XML_TYPE = 0x0003
RES_XML_START_NAMESPACE_TYPE = 0x0100
RES_XML_END_NAMESPACE_TYPE = 0x0101
RES_XML_START_ELEMENT_TYPE = 0x0102
RES_XML_END_ELEMENT_TYPE = 0x0103
RES_XML_RESOURCE_MAP_TYPE = 0x0180

# Data types
TYPE_STRING = 0x03
TYPE_INT_DEC = 0x10
TYPE_INT_BOOLEAN = 0x12

class AxmlBuilder:
    def __init__(self):
        self.strings = []
        self.string_map = {}
        self.res_ids = []

    def get_string_idx(self, s):
        if s not in self.string_map:
            idx = len(self.strings)
            self.strings.append(s)
            self.string_map[s] = idx
            return idx
        return self.string_map[s]

    def add_res_id(self, attr_name, res_id):
        idx = self.get_string_idx(attr_name)
        while len(self.res_ids) <= idx:
            self.res_ids.append(0)
        self.res_ids[idx] = res_id

    def build_string_pool(self):
        # Build UTF-16LE string pool
        string_data = bytearray()
        offsets = []
        curr_offset = 0

        for s in self.strings:
            offsets.append(curr_offset)
            encoded = s.encode('utf-16le') + b'\x00\x00'
            char_len = len(s)
            string_data.extend(struct.pack('<H', char_len))
            string_data.extend(encoded)
            curr_offset += 2 + len(encoded)

        # 4-byte align string data
        pad = (4 - (len(string_data) % 4)) % 4
        string_data.extend(b'\x00' * pad)

        header_size = 28
        strings_start = header_size + len(offsets) * 4
        chunk_size = strings_start + len(string_data)

        pool = struct.pack(
            '<HHIIIIII',
            RES_STRING_POOL_TYPE,
            header_size,
            chunk_size,
            len(self.strings),
            0, # style count
            0, # flags (0 = UTF-16)
            strings_start,
            0  # styles start
        )

        for off in offsets:
            pool += struct.pack('<I', off)
        pool += string_data
        return pool

    def build_res_map(self):
        if not self.res_ids:
            return b''
        chunk_size = 8 + len(self.res_ids) * 4
        data = struct.pack('<HHI', RES_XML_RESOURCE_MAP_TYPE, 8, chunk_size)
        for rid in self.res_ids:
            data += struct.pack('<I', rid)
        return data

    def start_ns(self, prefix, uri):
        p_idx = self.get_string_idx(prefix)
        u_idx = self.get_string_idx(uri)
        return struct.pack('<HHIIIII', RES_XML_START_NAMESPACE_TYPE, 16, 24, 1, 0xFFFFFFFF, p_idx, u_idx)

    def end_ns(self, prefix, uri):
        p_idx = self.get_string_idx(prefix)
        u_idx = self.get_string_idx(uri)
        return struct.pack('<HHIIIII', RES_XML_END_NAMESPACE_TYPE, 16, 24, 1, 0xFFFFFFFF, p_idx, u_idx)

    def start_element(self, name, ns_uri=None, attrs=None):
        n_idx = self.get_string_idx(name)
        ns_idx = self.get_string_idx(ns_uri) if ns_uri else 0xFFFFFFFF
        attrs = attrs or []

        attr_count = len(attrs)
        header_size = 16
        attr_start = 20
        attr_size = 20
        chunk_size = header_size + attr_start + (attr_count * attr_size)

        chunk = struct.pack(
            '<HHIIIIIHHHHHH',
            RES_XML_START_ELEMENT_TYPE,
            header_size,
            chunk_size,
            1, # line number
            0xFFFFFFFF, # comment
            ns_idx,
            n_idx,
            attr_start,
            attr_size,
            attr_count,
            0, 0, 0 # id, class, style index
        )

        for attr in attrs:
            # attr: (name, value, data_type, data_val, ns_uri)
            a_name, a_val, d_type, d_val, a_ns = attr
            an_idx = self.get_string_idx(a_name)
            ans_idx = self.get_string_idx(a_ns) if a_ns else 0xFFFFFFFF
            raw_idx = self.get_string_idx(str(a_val)) if a_val is not None else 0xFFFFFFFF

            chunk += struct.pack(
                '<IIIHBBI',
                ans_idx,
                an_idx,
                raw_idx,
                8, # typed value size
                0, # res0
                d_type,
                d_val
            )

        return chunk

    def end_element(self, name, ns_uri=None):
        n_idx = self.get_string_idx(name)
        ns_idx = self.get_string_idx(ns_uri) if ns_uri else 0xFFFFFFFF
        return struct.pack('<HHIIIII', RES_XML_END_ELEMENT_TYPE, 16, 24, 1, 0xFFFFFFFF, ns_idx, n_idx)

def generate_binary_manifest():
    builder = AxmlBuilder()
    
    # Pre-register attributes and resource IDs
    ANDROID_NS = "http://schemas.android.com/apk/res/android"
    
    builder.add_res_id("versionCode", 0x0101021b)
    builder.add_res_id("versionName", 0x0101021c)
    builder.add_res_id("minSdkVersion", 0x0101020c)
    builder.add_res_id("targetSdkVersion", 0x01010270)
    builder.add_res_id("name", 0x01010003)
    builder.add_res_id("label", 0x01010001)
    builder.add_res_id("icon", 0x01010002)
    builder.add_res_id("exported", 0x01010010)

    # Manifest nodes
    body = bytearray()
    body.extend(builder.start_ns("android", ANDROID_NS))

    # <manifest package="org.tqbm.madrasah.app" android:versionCode="1" android:versionName="1.0.0">
    pkg_idx = builder.get_string_idx("org.tqbm.madrasah.app")
    vn_idx = builder.get_string_idx("1.0.0-debug")
    manifest_attrs = [
        ("package", "org.tqbm.madrasah.app", TYPE_STRING, pkg_idx, None),
        ("versionCode", "1", TYPE_INT_DEC, 1, ANDROID_NS),
        ("versionName", "1.0.0-debug", TYPE_STRING, vn_idx, ANDROID_NS)
    ]
    body.extend(builder.start_element("manifest", None, manifest_attrs))

    # <uses-sdk android:minSdkVersion="21" android:targetSdkVersion="34"/>
    uses_sdk_attrs = [
        ("minSdkVersion", "21", TYPE_INT_DEC, 21, ANDROID_NS),
        ("targetSdkVersion", "34", TYPE_INT_DEC, 34, ANDROID_NS)
    ]
    body.extend(builder.start_element("uses-sdk", None, uses_sdk_attrs))
    body.extend(builder.end_element("uses-sdk", None))

    # <uses-permission android:name="android.permission.INTERNET"/>
    perm_idx = builder.get_string_idx("android.permission.INTERNET")
    perm_attrs = [
        ("name", "android.permission.INTERNET", TYPE_STRING, perm_idx, ANDROID_NS)
    ]
    body.extend(builder.start_element("uses-permission", None, perm_attrs))
    body.extend(builder.end_element("uses-permission", None))

    # <application android:label="TQBM Madrasah" android:allowBackup="true">
    app_label_idx = builder.get_string_idx("TQBM Madrasah")
    app_attrs = [
        ("label", "TQBM Madrasah", TYPE_STRING, app_label_idx, ANDROID_NS)
    ]
    body.extend(builder.start_element("application", None, app_attrs))

    # <activity android:name="org.tqbm.madrasah.app.MainActivity" android:exported="true">
    act_name_idx = builder.get_string_idx("org.tqbm.madrasah.app.MainActivity")
    act_attrs = [
        ("name", "org.tqbm.madrasah.app.MainActivity", TYPE_STRING, act_name_idx, ANDROID_NS),
        ("exported", "true", TYPE_INT_BOOLEAN, 0xFFFFFFFF, ANDROID_NS)
    ]
    body.extend(builder.start_element("activity", None, act_attrs))

    # <intent-filter>
    body.extend(builder.start_element("intent-filter", None, []))

    # <action android:name="android.intent.action.MAIN"/>
    action_idx = builder.get_string_idx("android.intent.action.MAIN")
    body.extend(builder.start_element("action", None, [("name", "android.intent.action.MAIN", TYPE_STRING, action_idx, ANDROID_NS)]))
    body.extend(builder.end_element("action", None))

    # <category android:name="android.intent.category.LAUNCHER"/>
    cat_idx = builder.get_string_idx("android.intent.category.LAUNCHER")
    body.extend(builder.start_element("category", None, [("name", "android.intent.category.LAUNCHER", TYPE_STRING, cat_idx, ANDROID_NS)]))
    body.extend(builder.end_element("category", None))

    body.extend(builder.end_element("intent-filter", None))
    body.extend(builder.end_element("activity", None))
    body.extend(builder.end_element("application", None))
    body.extend(builder.end_element("manifest", None))
    body.extend(builder.end_ns("android", ANDROID_NS))

    # String pool & res map
    string_pool = builder.build_string_pool()
    res_map = builder.build_res_map()

    total_size = 8 + len(string_pool) + len(res_map) + len(body)
    header = struct.pack('<HHI', RES_XML_TYPE, 8, total_size)

    return header + string_pool + res_map + body

if __name__ == '__main__':
    manifest_bytes = generate_binary_manifest()
    print(f"Generated Binary AXML Manifest: {len(manifest_bytes)} bytes")
    assert manifest_bytes[:4] == b'\x03\x00\x08\x00', "Invalid AXML magic!"
    print("AXML magic verified: 0x00080003 OK")

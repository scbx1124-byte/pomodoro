import zlib
import struct
import os

def create_png(r, g, b):
    width, height = 16, 16

    # Build raw pixel data (RGBA rows, filter byte per row)
    raw_data = b''
    for y in range(height):
        raw_data += b'\x00'  # filter byte: None
        for x in range(width):
            raw_data += bytes([r, g, b, 255])

    deflated = zlib.compress(raw_data)

    def chunk(chunk_type, data):
        type_and_data = chunk_type + data
        crc = zlib.crc32(type_and_data) & 0xFFFFFFFF
        return struct.pack('>I', len(data)) + type_and_data + struct.pack('>I', crc)

    signature = b'\x89PNG\r\n\x1a\n'
    ihdr_data = struct.pack('>IIBBBBB', width, height, 8, 6, 0, 0, 0)

    return signature + chunk(b'IHDR', ihdr_data) + chunk(b'IDAT', deflated) + chunk(b'IEND', b'')

icons = {
    'tray-idle.png': (128, 128, 128),   # gray
    'tray-focus.png': (233, 69, 96),    # orange/red
    'tray-break.png': (76, 175, 80),    # green
}

os.makedirs('assets', exist_ok=True)
for name, (r, g, b) in icons.items():
    with open(f'assets/{name}', 'wb') as f:
        f.write(create_png(r, g, b))
    print(f'Created assets/{name}')

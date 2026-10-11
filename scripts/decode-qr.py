import sys
import zxingcpp
from PIL import Image

def decode_image(image_path):
    try:
        img = Image.open(image_path)
        barcodes = zxingcpp.read_barcodes(img)
        if barcodes:
            return barcodes[0].text
        else:
            return None
    except Exception as e:
        print(f"ERROR: {e}", file=sys.stderr)
        return None

if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python decode-qr.py <image_path>")
        sys.exit(1)
    
    result = decode_image(sys.argv[1])
    if result:
        print(result)
        sys.exit(0)
    else:
        print("ERROR_NO_QR_FOUND")
        sys.exit(1)

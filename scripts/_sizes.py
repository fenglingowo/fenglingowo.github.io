from PIL import Image
import os, glob
for p in sorted(glob.glob(r"public/*.png")):
    im = Image.open(p)
    print(os.path.basename(p), im.size, im.mode, round(os.path.getsize(p)/1024/1024, 2), "MB")

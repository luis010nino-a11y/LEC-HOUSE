import os
import random
from PIL import Image, ImageEnhance, ImageOps

src_dir = r"d:\LEC HOUSE\fotos mariana - copia\eliminar fotos"
dst_dir = r"d:\LEC HOUSE\public\assets\familia"

os.makedirs(dst_dir, exist_ok=True)

# Delete existing images to start fresh
for f in os.listdir(dst_dir):
    os.remove(os.path.join(dst_dir, f))

files = [f for f in os.listdir(src_dir) if f.lower().endswith(('.jpg', '.jpeg'))]
random.shuffle(files)
selected = files[:30]

target_ratio = 4 / 5
target_width = 800
target_height = int(target_width / target_ratio)  # 1000

print(f"Processing {len(selected)} images for vertical 4:5 crop...")

for i, f in enumerate(selected):
    src_path = os.path.join(src_dir, f)
    dst_path = os.path.join(dst_dir, f"familia_{i+1}.jpg")
    
    try:
        with Image.open(src_path) as img:
            # Convert to RGB if needed
            if img.mode != 'RGB':
                img = img.convert('RGB')
            
            # Apply EXIF rotation
            img = ImageOps.exif_transpose(img)
            
            # Calculate crop box for 4:5 aspect ratio
            width, height = img.size
            current_ratio = width / height
            
            if current_ratio > target_ratio:
                # Image is wider than target ratio: crop width
                new_width = int(height * target_ratio)
                left = (width - new_width) / 2
                top = 0
                right = (width + new_width) / 2
                bottom = height
            else:
                # Image is taller than target ratio: crop height
                new_height = int(width / target_ratio)
                left = 0
                top = (height - new_height) / 2
                right = width
                bottom = (height + new_height) / 2
                
            img = img.crop((left, top, right, bottom))
            
            # Resize to target dimensions
            img = img.resize((target_width, target_height), Image.Resampling.LANCZOS)
            
            # Color grading
            enhancer_color = ImageEnhance.Color(img)
            img = enhancer_color.enhance(0.5)
            
            enhancer_contrast = ImageEnhance.Contrast(img)
            img = enhancer_contrast.enhance(1.25)
            
            # Save
            img.save(dst_path, "JPEG", quality=85, optimize=True)
            print(f"Processed {i+1}/30: {f}")
            
    except Exception as e:
        print(f"Error processing {f}: {e}")

print("Done processing vertical images.")

import cv2
import os
import random

def create_product_image(img, output_path):
    h, w = img.shape[:2]
    # Skeleton ratio: tall portrait (3:4 or 4:5)
    target_ratio = 3.0 / 4.0
    current_ratio = w / h
    
    if current_ratio > target_ratio:
        new_w = int(h * target_ratio)
        start_x = (w - new_w) // 2
        cropped = img[:, start_x:start_x+new_w]
    else:
        new_h = int(w / target_ratio)
        start_y = (h - new_h) // 2
        cropped = img[start_y:start_y+new_h, :]
        
    scale = 1000 / cropped.shape[1]
    final_size = cv2.resize(cropped, (1000, int(cropped.shape[0]*scale)))
    
    hsv = cv2.cvtColor(final_size, cv2.COLOR_BGR2HSV)
    hsv[:,:,1] = hsv[:,:,1] * 0.75 
    hsv[:,:,2] = hsv[:,:,2] * 0.85 
    img_desat = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    
    cv2.imwrite(output_path, img_desat, [int(cv2.IMWRITE_JPEG_QUALITY), 90])

if __name__ == "__main__":
    base_dir = "fotos mariana - copia"
    out_dir = os.path.join("public", "products")
    os.makedirs(out_dir, exist_ok=True)
    
    files = [f for f in os.listdir(base_dir) if f.lower().endswith(('.jpg', '.png'))]
    random.shuffle(files)
    
    # Select 8 random images for the catalog
    selected = files[:8]
    for i, f in enumerate(selected):
        img = cv2.imread(os.path.join(base_dir, f))
        if img is not None:
            create_product_image(img, os.path.join(out_dir, f"prod_{i+1}.jpg"))
            print(f"Producto {i+1} creado.")

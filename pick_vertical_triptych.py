import cv2
import os
import random

def process_raw_image(img, output_path):
    # Resize keeping aspect ratio (to avoid massive files)
    scale_resize = 1500 / img.shape[1] 
    final_size = cv2.resize(img, (1500, int(img.shape[0]*scale_resize)))
    
    # Filtro oscuro
    hsv = cv2.cvtColor(final_size, cv2.COLOR_BGR2HSV)
    hsv[:,:,1] = hsv[:,:,1] * 0.70 
    hsv[:,:,2] = hsv[:,:,2] * 0.90 
    img_desat = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    
    alpha = 1.15  
    beta = -5    
    final_img = cv2.convertScaleAbs(img_desat, alpha=alpha, beta=beta)
    
    cv2.imwrite(output_path, final_img, [int(cv2.IMWRITE_JPEG_QUALITY), 95])
    return True

if __name__ == "__main__":
    base_dir = "fotos mariana - copia"
    files = [f for f in os.listdir(base_dir) if f.lower().endswith('.jpg') or f.lower().endswith('.png')]
    
    banned = ['img_6592', 'img_6639', 'img_6640', 'img_6616', 'img_6342', 'img_6084', 'img_6634']
    
    vertical_files = []
    print("Buscando fotos verticales (portrait) para mejor proporción...")
    
    # Check images until we have a good pool
    random.shuffle(files)
    
    for f in files:
        if any(b in f.lower() for b in banned):
            continue
            
        img_path = os.path.join(base_dir, f)
        img = cv2.imread(img_path)
        if img is None: continue
        
        h, w = img.shape[:2]
        if h > w * 1.2: # Estrictamente vertical
            vertical_files.append((f, img))
            if len(vertical_files) >= 3:
                break
                
    if len(vertical_files) >= 3:
        print(f"Seleccionadas: {[x[0] for x in vertical_files]}")
        process_raw_image(vertical_files[0][1], os.path.join("public", "hero_models.jpg"))
        process_raw_image(vertical_files[1][1], os.path.join("public", "hero_2.jpg"))
        process_raw_image(vertical_files[2][1], os.path.join("public", "hero_3.jpg"))
        print("Hecho.")
    else:
        print("No se encontraron suficientes fotos verticales.")

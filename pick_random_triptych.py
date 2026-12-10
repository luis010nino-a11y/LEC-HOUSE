import cv2
import os
import random

def process_raw_image(input_path, output_path):
    print(f"Procesando {input_path}...")
    img = cv2.imread(input_path)
    if img is None: return False
    
    # Resize keeping aspect ratio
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
    
    # Excluir las que no le gustaron
    banned = ['img_6592', 'img_6639', 'img_6640', 'img_6616']
    valid_files = []
    for f in files:
        if not any(b in f.lower() for b in banned):
            valid_files.append(f)
            
    # Elegir 3 al azar
    random.seed() # Use current time
    selected = random.sample(valid_files, 3)
    
    print(f"Seleccionadas al azar: {selected}")
    
    process_raw_image(os.path.join(base_dir, selected[0]), os.path.join("public", "hero_models.jpg"))
    process_raw_image(os.path.join(base_dir, selected[1]), os.path.join("public", "hero_2.jpg"))
    process_raw_image(os.path.join(base_dir, selected[2]), os.path.join("public", "hero_3.jpg"))

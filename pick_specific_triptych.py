import cv2
import os
import numpy as np
import random

def get_darkness_score(img):
    # Asumimos que la camiseta está en el centro inferior
    h, w = img.shape[:2]
    center_roi = img[int(h*0.4):int(h*0.8), int(w*0.3):int(w*0.7)]
    # Convertir a HSV y medir el Value (brillo)
    hsv = cv2.cvtColor(center_roi, cv2.COLOR_BGR2HSV)
    v_channel = hsv[:,:,2]
    # Score es porcentaje de pixeles oscuros (V < 50)
    dark_pixels = np.sum(v_channel < 60)
    total_pixels = v_channel.size
    return dark_pixels / total_pixels

def get_face_count(img, cascade):
    h, w = img.shape[:2]
    scale = 800 / w
    resized = cv2.resize(img, (800, int(h * scale)))
    gray = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)
    faces = cascade.detectMultiScale(gray, 1.1, 4)
    return len(faces)

def process_raw_image(img, output_path):
    scale_resize = 1500 / img.shape[1] 
    final_size = cv2.resize(img, (1500, int(img.shape[0]*scale_resize)))
    
    hsv = cv2.cvtColor(final_size, cv2.COLOR_BGR2HSV)
    hsv[:,:,1] = hsv[:,:,1] * 0.70 
    hsv[:,:,2] = hsv[:,:,2] * 0.90 
    img_desat = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    
    alpha = 1.15  
    beta = -5    
    final_img = cv2.convertScaleAbs(img_desat, alpha=alpha, beta=beta)
    cv2.imwrite(output_path, final_img, [int(cv2.IMWRITE_JPEG_QUALITY), 95])

if __name__ == "__main__":
    base_dir = "fotos mariana - copia"
    files = [f for f in os.listdir(base_dir) if f.lower().endswith(('.jpg', '.png'))]
    random.shuffle(files)
    
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    
    best_group_img = None
    max_faces = 0
    
    best_dark_shirt_img = None
    max_darkness = 0
    
    print("Buscando foto de grupo y foto de camiseta negra...")
    
    # Evaluar hasta 100 imágenes para ser rápidos
    for f in files[:100]:
        img_path = os.path.join(base_dir, f)
        img = cv2.imread(img_path)
        if img is None: continue
        
        h, w = img.shape[:2]
        if h > w * 1.1: # Vertical
            # Buscar grupo
            faces = get_face_count(img, face_cascade)
            if faces > max_faces:
                max_faces = faces
                best_group_img = img
                print(f"Mejor grupo por ahora: {f} con {faces} caras")
                
            # Buscar camiseta negra
            darkness = get_darkness_score(img)
            if darkness > max_darkness and faces < 2: # Preferir que esté solo
                max_darkness = darkness
                best_dark_shirt_img = img
                
    if best_dark_shirt_img is not None:
        process_raw_image(best_dark_shirt_img, os.path.join("public", "hero_models.jpg"))
        print("Guardada izquierda (camiseta negra)")
        
    if best_group_img is not None:
        process_raw_image(best_group_img, os.path.join("public", "hero_2.jpg"))
        print("Guardada centro (grupo)")

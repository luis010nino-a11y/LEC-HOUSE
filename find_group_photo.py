import cv2
import os
import shutil

def process_and_save(image_path, output_path):
    print(f"Mejor imagen encontrada: {image_path}. Procesando...")
    img = cv2.imread(image_path)
    
    # Redimensionar si es muy grande para web (e.g. max width 1920)
    h, w = img.shape[:2]
    if w > 1920:
        scale = 1920 / w
        img = cv2.resize(img, (1920, int(h * scale)))
        
    # Aplicar estética "streetwear / cruda":
    # 1. Bajar saturación (convertir a HSV, reducir S, volver a BGR)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    hsv[:,:,1] = hsv[:,:,1] * 0.7 # 70% saturación
    # 2. Bajar brillo
    hsv[:,:,2] = hsv[:,:,2] * 0.9 # 90% brillo
    img_desat = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    
    # 3. Aumentar contraste (CLAHE sobre canal L o directo alpha/beta)
    alpha = 1.15 # Contraste
    beta = -10   # Brillo
    final_img = cv2.convertScaleAbs(img_desat, alpha=alpha, beta=beta)
    
    # Añadir un poco de ruido (grano)
    import numpy as np
    noise = np.random.normal(0, 5, final_img.shape).astype(np.uint8)
    final_img = cv2.addWeighted(final_img, 0.95, noise, 0.05, 0)
    
    cv2.imwrite(output_path, final_img, [int(cv2.IMWRITE_JPEG_QUALITY), 90])
    print(f"Guardado exitosamente en {output_path}")

def find_group_photo(directory, output_path):
    # Cargar clasificador de caras
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    
    max_faces = 0
    best_image = None
    count = 0
    
    print("Analizando imágenes para encontrar la foto grupal...")
    for filename in os.listdir(directory):
        if filename.lower().endswith(('.png', '.jpg', '.jpeg')):
            filepath = os.path.join(directory, filename)
            
            img = cv2.imread(filepath)
            if img is None: continue
            
            # Para detección rápida, reducir la imagen
            h, w = img.shape[:2]
            scale = 800 / w
            resized = cv2.resize(img, (800, int(h * scale)))
            gray = cv2.cvtColor(resized, cv2.COLOR_BGR2GRAY)
            
            faces = face_cascade.detectMultiScale(gray, scaleFactor=1.1, minNeighbors=4, minSize=(30, 30))
            
            if len(faces) > max_faces:
                max_faces = len(faces)
                best_image = filepath
                
            count += 1
            if count % 50 == 0:
                print(f"Procesadas {count} imágenes. Máximo caras hasta ahora: {max_faces} en {os.path.basename(best_image)}")
                
    if best_image:
        print(f"Análisis completado. Foto con más caras ({max_faces}): {os.path.basename(best_image)}")
        process_and_save(best_image, output_path)
    else:
        print("No se encontró ninguna imagen con caras claras. Seleccionando la primera.")
        files = [f for f in os.listdir(directory) if f.lower().endswith('.jpg')]
        if files:
            process_and_save(os.path.join(directory, files[0]), output_path)

if __name__ == "__main__":
    input_dir = os.path.join(os.getcwd(), "fotos mariana - copia")
    output_img = os.path.join(os.getcwd(), "public", "hero_models.jpg")
    find_group_photo(input_dir, output_img)

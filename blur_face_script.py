import cv2
import os

def blur_face(img):
    # Cargar el clasificador
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    
    # Reducir tamaño temporalmente para la detección porque la imagen original puede ser enorme
    h_orig, w_orig = img.shape[:2]
    scale = 1000 / w_orig
    resized_for_det = cv2.resize(img, (1000, int(h_orig * scale)))
    gray = cv2.cvtColor(resized_for_det, cv2.COLOR_BGR2GRAY)
    
    # Detectar caras
    faces = face_cascade.detectMultiScale(gray, 1.1, 4)
    
    if len(faces) == 0:
        print("No se encontraron caras con parámetros estándar. Intentando parámetros más suaves...")
        faces = face_cascade.detectMultiScale(gray, 1.05, 2)
        
    print(f"Se encontraron {len(faces)} caras.")
    
    # Aplicar blur a cada cara encontrada en la imagen original
    for (x, y, w, h) in faces:
        # Escalar las coordenadas a la imagen original
        orig_x = int(x / scale)
        orig_y = int(y / scale)
        orig_w = int(w / scale)
        orig_h = int(h / scale)
        
        # Expandir la caja un poco para cubrir toda la cabeza y no solo la cara (aesthetic)
        margin_x = int(orig_w * 0.2)
        margin_y = int(orig_h * 0.3)
        
        x1 = max(0, orig_x - margin_x)
        y1 = max(0, orig_y - margin_y)
        x2 = min(w_orig, orig_x + orig_w + margin_x)
        y2 = min(h_orig, orig_y + orig_h + margin_y)
        
        # Extraer región
        roi = img[y1:y2, x1:x2]
        
        # Aplicar blur gaussiano intenso (kernel grande)
        k_size = (orig_w // 2) | 1 # Asegurar que sea impar
        if k_size < 3: k_size = 3
        # Repetir el blur varias veces para que sea muy fuerte (aesthetic)
        for _ in range(3):
            roi = cv2.GaussianBlur(roi, (k_size*2+1, k_size*2+1), 30)
            
        img[y1:y2, x1:x2] = roi
        
    return img

def process_left_image(input_path, output_path):
    print(f"Cargando {input_path}...")
    img = cv2.imread(input_path)
    
    if img is None:
        print("Error: No se encontró la imagen.")
        return
        
    h, w = img.shape[:2]
    
    # 1. Aplicar "Un poquito de zoom pero sin cortar personas"
    # En lugar de letterboxing extremo (pad_x) o un crop que rompa todo, 
    # recortamos un poco de los lados (ej. 15%) simulando zoom
    crop_x = int(w * 0.15)
    img_zoomed = img[:, crop_x:w-crop_x]
    
    # También podemos hacer resize directo
    scale_resize = 1080 / img_zoomed.shape[0]
    final_size = cv2.resize(img_zoomed, (int(img_zoomed.shape[1]*scale_resize), 1080))
    
    # Como la proporción no será exactamente 1:2, le añadimos pad mínimo para que el CSS
    # object-fit: cover no recorte tanto arriba/abajo
    target_w = int(1080 * 0.5) # 1:2 ratio
    current_w = final_size.shape[1]
    
    if current_w < target_w:
        # Necesita pad a los lados
        pad_x = (target_w - current_w) // 2
        final_size = cv2.copyMakeBorder(final_size, 0, 0, pad_x, pad_x, cv2.BORDER_CONSTANT, value=[0,0,0])
        
    # 2. Aplicar difuminado en la cara (Face Blur)
    final_size = blur_face(final_size)
    
    # 3. Filtros Lec House / Skeleton
    hsv = cv2.cvtColor(final_size, cv2.COLOR_BGR2HSV)
    hsv[:,:,1] = hsv[:,:,1] * 0.70 
    hsv[:,:,2] = hsv[:,:,2] * 0.90 
    img_desat = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    
    alpha = 1.15  
    beta = -5    
    final_img = cv2.convertScaleAbs(img_desat, alpha=alpha, beta=beta)
    
    # 4. Guardar
    cv2.imwrite(output_path, final_img, [int(cv2.IMWRITE_JPEG_QUALITY), 95])
    print(f"Imagen guardada en {output_path}")

if __name__ == "__main__":
    import glob
    files = glob.glob(os.path.join("fotos mariana - copia", "IMG_6592.*"))
    if files:
        process_left_image(files[0], os.path.join("public", "hero_models.jpg"))
    else:
        print("No se encontró IMG_6592.")

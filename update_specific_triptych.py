import cv2
import os
import glob

def process_image(input_pattern, output_path, letterbox=False):
    # Encontrar archivo que coincida (para manejar .JPG o .PNG)
    files = glob.glob(input_pattern)
    if not files:
        print(f"No se encontró el archivo: {input_pattern}")
        # Intentar buscar sin case sensitivity o extensiones
        base = os.path.basename(input_pattern).split('.')[0]
        dir_path = os.path.dirname(input_pattern)
        for ext in ['.jpg', '.jpeg', '.png', '.JPG', '.JPEG', '.PNG']:
            alt_path = os.path.join(dir_path, base + ext)
            if os.path.exists(alt_path):
                files = [alt_path]
                break
        
    if not files:
        print(f"Definitivamente no se encontró: {input_pattern}")
        return

    image_path = files[0]
    print(f"Cargando imagen: {image_path}")
    img = cv2.imread(image_path)
    if img is None:
        print("Error al cargar la imagen.")
        return
        
    h, w = img.shape[:2]
    target_ratio = 1.0 / 2.0
    current_ratio = w / h
    
    if letterbox:
        # Añadir bandas negras (pad) para mantener toda la imagen visible y evitar zoom
        # Queremos que new_h / new_w = 2.0
        if current_ratio > target_ratio:
            # Muy ancha: añadir bandas arriba y abajo
            new_w = w
            new_h = int(w / target_ratio)
            pad_y = (new_h - h) // 2
            cropped = cv2.copyMakeBorder(img, pad_y, pad_y, 0, 0, cv2.BORDER_CONSTANT, value=[0,0,0])
        else:
            # Muy alta: añadir bandas a los lados
            new_h = h
            new_w = int(h * target_ratio)
            pad_x = (new_w - w) // 2
            cropped = cv2.copyMakeBorder(img, 0, 0, pad_x, pad_x, cv2.BORDER_CONSTANT, value=[0,0,0])
    else:
        # Recorte normal (cover)
        if current_ratio > target_ratio:
            new_w = int(h * target_ratio)
            start_x = (w - new_w) // 2
            cropped = img[:, start_x:start_x+new_w]
        else:
            new_h = int(w / target_ratio)
            start_y = (h - new_h) // 2
            cropped = img[start_y:start_y+new_h, :]
            
    # Resize
    scale = 1080 / cropped.shape[0]
    final_size = cv2.resize(cropped, (int(cropped.shape[1]*scale), 1080))
    
    # Filtro oscuro
    hsv = cv2.cvtColor(final_size, cv2.COLOR_BGR2HSV)
    hsv[:,:,1] = hsv[:,:,1] * 0.70 
    hsv[:,:,2] = hsv[:,:,2] * 0.90 
    img_desat = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    
    alpha = 1.15  
    beta = -5    
    final_img = cv2.convertScaleAbs(img_desat, alpha=alpha, beta=beta)
    
    cv2.imwrite(output_path, final_img, [int(cv2.IMWRITE_JPEG_QUALITY), 90])
    print(f"Guardado: {output_path}")

if __name__ == "__main__":
    base_dir = "fotos mariana - copia"
    
    # Izquierda: "quitale un ppoquito se zoomm a la foto de la izquierda" (era IMG_6616)
    process_image(os.path.join(base_dir, "IMG_6616.JPG"), os.path.join("public", "hero_models.jpg"), letterbox=True)
    
    # Medio: IMG_6639
    process_image(os.path.join(base_dir, "IMG_6639.JPG"), os.path.join("public", "hero_2.jpg"), letterbox=False)
    
    # Derecha: IMG_6640.PNG
    process_image(os.path.join(base_dir, "IMG_6640.*"), os.path.join("public", "hero_3.jpg"), letterbox=False)

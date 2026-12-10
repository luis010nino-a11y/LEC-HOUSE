import cv2
import os

def process_hero_image(image_path, output_path):
    print(f"Cargando imagen: {image_path}")
    img = cv2.imread(image_path)
    if img is None:
        print("Error: No se pudo cargar la imagen.")
        return
        
    h, w = img.shape[:2]
    
    # Recorte vertical (Formato 9:16)
    target_ratio = 9.0 / 16.0
    current_ratio = w / h
    
    if current_ratio > target_ratio:
        # La imagen es muy ancha, cortar los lados
        new_w = int(h * target_ratio)
        start_x = (w - new_w) // 2
        cropped = img[:, start_x:start_x+new_w]
    else:
        # La imagen es muy alta, cortar arriba/abajo
        new_h = int(w / target_ratio)
        start_y = (h - new_h) // 2
        cropped = img[start_y:start_y+new_h, :]
        
    # Redimensionar a una altura razonable para la web (ej. 1080p alto)
    scale = 1080 / cropped.shape[0]
    final_size = cv2.resize(cropped, (int(cropped.shape[1]*scale), 1080))
    
    # Edición cruda / streetwear
    # Convertir a HSV para saturación
    hsv = cv2.cvtColor(final_size, cv2.COLOR_BGR2HSV)
    hsv[:,:,1] = hsv[:,:,1] * 0.75 # Reducir saturación
    hsv[:,:,2] = hsv[:,:,2] * 0.95 # Ligeramente más oscuro
    img_desat = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    
    # Contraste
    alpha = 1.1  # Contraste
    beta = -5    # Brillo
    final_img = cv2.convertScaleAbs(img_desat, alpha=alpha, beta=beta)
    
    cv2.imwrite(output_path, final_img, [int(cv2.IMWRITE_JPEG_QUALITY), 90])
    print(f"Imagen guardada en: {output_path}")

if __name__ == "__main__":
    # Suponemos que la imagen de grupo es una de las más grandes o elegimos IMG_6616
    input_file = os.path.join("fotos mariana - copia", "IMG_6616.JPG")
    
    # Si por alguna razón no existe, intentamos con otra grande
    if not os.path.exists(input_file):
        files = [f for f in os.listdir("fotos mariana - copia") if f.lower().endswith('.jpg')]
        input_file = os.path.join("fotos mariana - copia", files[-1])
        
    output_file = os.path.join("public", "hero_models.jpg")
    process_hero_image(input_file, output_file)

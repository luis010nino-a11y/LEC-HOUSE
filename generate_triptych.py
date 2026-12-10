import cv2
import os

def process_triptych_image(image_path, output_path):
    print(f"Cargando imagen: {image_path}")
    img = cv2.imread(image_path)
    if img is None:
        print("Error: No se pudo cargar la imagen.")
        return
        
    h, w = img.shape[:2]
    
    # Recorte vertical más extremo para Triptych (Formato 1:2 o 9:16)
    # Como ocupa 1/3 de pantalla, será más alto que ancho (approx 1:3 o 1:2)
    target_ratio = 1.0 / 2.0
    current_ratio = w / h
    
    if current_ratio > target_ratio:
        # La imagen es muy ancha
        new_w = int(h * target_ratio)
        start_x = (w - new_w) // 2
        cropped = img[:, start_x:start_x+new_w]
    else:
        # La imagen es muy alta
        new_h = int(w / target_ratio)
        start_y = (h - new_h) // 2
        cropped = img[start_y:start_y+new_h, :]
        
    # Redimensionar a una altura razonable (ej. 1080p alto)
    scale = 1080 / cropped.shape[0]
    final_size = cv2.resize(cropped, (int(cropped.shape[1]*scale), 1080))
    
    # Filtro oscuro/crudo
    hsv = cv2.cvtColor(final_size, cv2.COLOR_BGR2HSV)
    hsv[:,:,1] = hsv[:,:,1] * 0.70 
    hsv[:,:,2] = hsv[:,:,2] * 0.90 
    img_desat = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
    
    alpha = 1.15  
    beta = -5    
    final_img = cv2.convertScaleAbs(img_desat, alpha=alpha, beta=beta)
    
    cv2.imwrite(output_path, final_img, [int(cv2.IMWRITE_JPEG_QUALITY), 90])
    print(f"Imagen guardada en: {output_path}")

if __name__ == "__main__":
    # Buscar fotos grandes que probablemente son fotos grupales o posadas
    directory = "fotos mariana - copia"
    files = [f for f in os.listdir(directory) if f.lower().endswith('.jpg')]
    
    # Sort by size to get some interesting ones
    files_with_size = [(f, os.path.getsize(os.path.join(directory, f))) for f in files]
    files_with_size.sort(key=lambda x: x[1], reverse=True)
    
    # Asumimos que hero_models.jpg y hero_levitate.jpg serán reemplazadas manualmente por el usuario.
    # Pero para el efecto inicial, generaremos hero_2 y hero_3 a partir de otras fotos.
    if len(files_with_size) >= 4:
        img2 = os.path.join(directory, files_with_size[1][0]) # Segunda foto más grande
        img3 = os.path.join(directory, files_with_size[2][0]) # Tercera foto más grande
        
        process_triptych_image(img2, os.path.join("public", "hero_2.jpg"))
        process_triptych_image(img3, os.path.join("public", "hero_3.jpg"))

import cv2
import os
import glob

def blur_face(img):
    face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
    h_orig, w_orig = img.shape[:2]
    scale = 1000 / w_orig
    resized_for_det = cv2.resize(img, (1000, int(h_orig * scale)))
    gray = cv2.cvtColor(resized_for_det, cv2.COLOR_BGR2GRAY)
    
    faces = face_cascade.detectMultiScale(gray, 1.1, 4)
    if len(faces) == 0:
        faces = face_cascade.detectMultiScale(gray, 1.05, 2)
        
    for (x, y, w, h) in faces:
        orig_x = int(x / scale)
        orig_y = int(y / scale)
        orig_w = int(w / scale)
        orig_h = int(h / scale)
        
        margin_x = int(orig_w * 0.2)
        margin_y = int(orig_h * 0.3)
        
        x1 = max(0, orig_x - margin_x)
        y1 = max(0, orig_y - margin_y)
        x2 = min(w_orig, orig_x + orig_w + margin_x)
        y2 = min(h_orig, orig_y + orig_h + margin_y)
        
        roi = img[y1:y2, x1:x2]
        k_size = (orig_w // 2) | 1 
        if k_size < 3: k_size = 3
        for _ in range(3):
            roi = cv2.GaussianBlur(roi, (k_size*2+1, k_size*2+1), 30)
        img[y1:y2, x1:x2] = roi
    return img

def process_raw_image(input_pattern, output_path, apply_blur=False):
    files = glob.glob(input_pattern)
    if not files:
        base = os.path.basename(input_pattern).split('.')[0]
        dir_path = os.path.dirname(input_pattern)
        for ext in ['.jpg', '.jpeg', '.png', '.JPG', '.JPEG', '.PNG']:
            alt_path = os.path.join(dir_path, base + ext)
            if os.path.exists(alt_path):
                files = [alt_path]
                break
                
    if not files:
        print(f"No se encontró: {input_pattern}")
        return

    print(f"Procesando {files[0]}...")
    img = cv2.imread(files[0])
    if img is None: return
    
    # NO CROP, NO PAD. Mantener el ratio original para que el CSS (object-fit: cover) haga su magia.
    # Solo hacer resize para no tener archivos de 10MB
    scale_resize = 1500 / img.shape[1] # ancho max 1500px para excelente calidad
    final_size = cv2.resize(img, (1500, int(img.shape[0]*scale_resize)))
    
    if apply_blur:
        final_size = blur_face(final_size)
        
    # Filtro oscuro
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
    process_raw_image(os.path.join(base_dir, "IMG_6592.*"), os.path.join("public", "hero_models.jpg"), apply_blur=True)
    process_raw_image(os.path.join(base_dir, "IMG_6639.*"), os.path.join("public", "hero_2.jpg"), apply_blur=False)
    process_raw_image(os.path.join(base_dir, "IMG_6640.*"), os.path.join("public", "hero_3.jpg"), apply_blur=False)

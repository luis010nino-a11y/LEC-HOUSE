import cv2
import os

def process_raw_image(input_path, output_path):
    img = cv2.imread(input_path)
    if img is None: return False
    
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
    return True

if __name__ == "__main__":
    process_raw_image(os.path.join("fotos mariana - copia", "IMG_6639.JPG"), os.path.join("public", "hero_2.jpg"))

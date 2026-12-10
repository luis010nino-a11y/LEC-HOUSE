from PIL import Image

def remove_black_background(input_path, output_path):
    # Abrir imagen y asegurar que tenga canal alpha
    img = Image.open(input_path).convert("RGBA")
    datas = img.getdata()

    newData = []
    # Si el pixel es negro (o casi negro), hacerlo transparente
    for item in datas:
        # item = (R, G, B, A)
        if item[0] < 30 and item[1] < 30 and item[2] < 30:
            newData.append((0, 0, 0, 0)) # Transparente
        else:
            newData.append(item) # Mantener color original (blanco)

    img.putdata(newData)
    
    # Recortar espacios vacíos (opcional, para centrar mejor el logo)
    bbox = img.getbbox()
    if bbox:
        img = img.crop(bbox)
        
    img.save(output_path, "PNG")

if __name__ == "__main__":
    # Usamos la imagen que guardamos antes en public/hero_2.png (que era el logo)
    remove_black_background("public/hero_2.png", "public/logo.png")
    print("Fondo negro eliminado y guardado como logo.png")

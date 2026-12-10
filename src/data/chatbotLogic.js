import { productsData } from './products';

// Lógica de palabras clave para el bot interno
export const getBotResponse = (userInput, currencyFormatFunc) => {
  const text = userInput.toLowerCase();
  
  if (text.match(/(hola|buenas|saludos|hey|que tal)/)) {
    return "¡Bienvenido a Lec House! ✦ ¿En qué puedo ayudarte? Puedes preguntarme por envíos, precios o tallas.";
  }
  
  if (text.match(/(envio|envío|tiempo|demora|llega|domicilio|shipping)/)) {
    return "Hacemos envíos a nivel nacional. Los despachos toman de 3 a 5 días hábiles. Para envíos internacionales, ponte en contacto directo con nosotros.";
  }
  
  if (text.match(/(talla|size|fit|medida|queda)/)) {
    return "Todas nuestras prendas tienen una silueta OVERSIZED / Boxy Fit, pensada para una caída pesada. Si buscas un corte más regular, te recomendamos pedir una talla menos.";
  }
  
  if (text.match(/(quien|marca|lec house|concepto)/)) {
    return "Somos LEC HOUSE. Hacemos piezas para personas que no pertenecen a este mundo. Calidad pesada, estética oscura y cruda.";
  }
  
  if (text.match(/(precio|vale|cuesta|cuanto)/)) {
    // Si menciona un producto en específico
    if (text.includes("hoodie") || text.includes("buzo")) {
      const hoodie = productsData.find(p => p.name.toLowerCase().includes("hoodie"));
      return `Nuestras Hoodies (como la ${hoodie.name}) están alrededor de ${currencyFormatFunc(hoodie.price)}. Son heavy-weight de la mejor calidad.`;
    }
    if (text.includes("pant") || text.includes("cargo")) {
      const pant = productsData.find(p => p.name.toLowerCase().includes("cargo") || p.name.toLowerCase().includes("pant"));
      return `Los pantalones como el ${pant.name} cuestan ${currencyFormatFunc(pant.price)}.`;
    }
    return "Nuestras camisetas inician desde 320,000 COP y las prendas pesadas como hoodies desde 420,000 COP. ¿Buscas algo en específico?";
  }
  
  if (text.match(/(gracias|vale|ok|perfecto)/)) {
    return "¡A ti! Si necesitas ayuda para armar un outfit, aquí estaré.";
  }

  return "No estoy 100% seguro de entender. ✦ Puedes navegar por nuestro menú superior para ver la ropa, o preguntarme sobre precios y tiempos de envío.";
};

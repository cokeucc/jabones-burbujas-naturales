// src/data/products.js

// ✨ Productos destacados (incluyendo la nueva propiedad 'descripcion')
const productosDestacados = [
    { 
        id: "d1", 
        nombre: "Jabón Esfera Dragon Ball", 
        precio: 5200, 
        imagen: "/41.png",
        descripcion: "Descubre el máximo confort con este jabón premium de lavanda. Formulado con aceites esenciales orgánicos para un efecto profundamente relajante. Ideal para pieles secas, proporciona hidratación duradera y un aroma calmante antes de dormir."
    },
    { 
        id: "d2", 
        nombre: "Jabón Par de pies", 
        precio: 4800, 
        imagen: "/65.png",
        descripcion: "Un clásico para el cuidado diario. Este jabón de coco natural es rico en ácidos grasos que limpian suavemente sin resecar. Perfecto para pieles sensibles, deja una sensación sedosa y un aroma tropical ligero y fresco."
    },
    { 
        id: "d3", 
        nombre: "Jabón Pies con accesorios", 
        precio: 4900, 
        imagen: "66.png",
        descripcion: "Siente el poder revitalizante de la menta en tu piel. Este jabón estimula la circulación y proporciona una limpieza profunda. Su efecto frío es ideal para despertar por la mañana o después del ejercicio. Fragancia natural y vigorizante."
    },
    { 
        id: "d4", 
        nombre: "Jabón Oso con letras", 
        precio: 5500, 
        imagen: "67.png",
        descripcion: "Jabón de lujo enriquecido con aceite puro de rosa mosqueta, conocido por sus propiedades regeneradoras. Ayuda a atenuar marcas y cicatrices menores. Una opción elegante para quienes buscan el máximo cuidado antiedad."
    },
    { 
        id: "d5", 
        nombre: "Jabón de Rosa Mosqueta Deluxe", 
        precio: 5500, 
        imagen: "/68.png",
        descripcion: "Jabón de lujo enriquecido con aceite puro de rosa mosqueta, conocido por sus propiedades regeneradoras. Ayuda a atenuar marcas y cicatrices menores. Una opción elegante para quienes buscan el máximo cuidado antiedad."
    },
];

// 🧴 Productos por categorías (incluyendo la nueva propiedad 'descripcion')
const productos = [
    // --- Matrimonio (Elegancia y Romance) ---
    { id: 1, nombre: "Jabón corazon argollas", precio: 4500, imagen: "/62.png", categoria: "Matrimonio", descripcion: "Un recuerdo elegante y sereno. Este jabón de lavanda simboliza la calma y el amor duradero. Perfecto para agradecer a sus invitados en una boda clásica." },
    { id: 2, nombre: "Jabón pareja de novios", precio: 4000, imagen: "/60.png", categoria: "Matrimonio", descripcion: "Ideal para un recuerdo de boda rústico y natural. El jabón de avena es suave y nutritivo, un regalo de pureza y bienestar para sus seres queridos." },
    { id: 3, nombre: "Jabón manos de novios", precio: 4200, imagen: "/61.png", categoria: "Matrimonio", descripcion: "Regale un toque de frescura y vitalidad. Este jabón de menta es un detalle moderno y energizante para bodas llenas de celebración y baile." },
    

    // --- Despedida Soltera (Diversión y Coquetería) ---
    { id: 6, nombre: "Jabón de Almendra", precio: 4100, imagen: "/3.jpg", categoria: "Despedida Soltera", descripcion: "Un regalo coqueto para la novia y sus amigas. Este jabón de almendra, con aroma dulce y notas festivas, es el detalle perfecto para una noche de diversión." },
    { id: 7, nombre: "Jabón de Miel", precio: 4400, imagen: "/4.jpg", categoria: "Despedida Soltera", descripcion: "El toque dulce que no puede faltar. Jabón de miel natural, ideal para recuerdos de despedida que buscan celebrar la dulzura de la amistad antes del gran día." },
    { id: 8, nombre: "Jabón de Naranja", precio: 4200, imagen: "/5.jpg", categoria: "Despedida Soltera", descripcion: "Energía cítrica para una fiesta inolvidable. Este jabón de naranja evoca alegría y un espíritu vibrante, perfecto para una despedida de soltera llena de luz." },
    { id: 9, nombre: "Jabón de Café", precio: 4600, imagen: "/6.jpg", categoria: "Despedida Soltera", descripcion: "Un recuerdo especial para las que aguantan toda la noche. Jabón de café con efecto exfoliante suave, ideal para revitalizar la piel después de la celebración." },
    { id: 10, nombre: "Jabón Especial", precio: 4800, imagen: "/7.jpg", categoria: "Despedida Soltera", descripcion: "El jabón ideal para un detalle personalizado. Diseño exclusivo con fragancias a elección que lo convierte en el recuerdo temático de tu despedida de soltera." },

    // --- Baby Shower (Ternura y Cuidado Suave) ---
    { id: 11, nombre: "Jabón oso con letras", precio: 5200, imagen: "/67.png", categoria: "Baby Shower", descripcion: "Máximo cuidado para los invitados del bebé. Jabón hipoalergénico con ingredientes premium y un aroma neutro, simbolizando la pureza del nuevo miembro de la familia." },
    { id: 12, nombre: "Jabón par de pies", precio: 4500, imagen: "/65.png", categoria: "Baby Shower", descripcion: "Jabón de lavanda con efecto calmante. El recuerdo más tierno para un baby shower, que evoca la paz y la tranquilidad antes de la llegada del bebé." },
    { id: 13, nombre: "Jabón un pie con llavero", precio: 4000, imagen: "/66.png", categoria: "Baby Shower", descripcion: "La suavidad que la ocasión requiere. Este jabón de avena es ideal para pieles sensibles y un recuerdo que destaca por su pureza y naturalidad en el evento." },
    { id: 14, nombre: "Jabón de Menta", precio: 4200, imagen: "/64.png", categoria: "Baby Shower", descripcion: "Un pequeño toque de frescura para agradecer a tus invitados. Jabón de menta, perfecto para baby showers de verano y al aire libre." },

    // --- Religiosos (Delicadeza y Pureza) ---
    { id: 16, nombre: "Jabón corazon angel", precio: 4700, imagen: "/63.png", categoria: "Religiosos", descripcion: "Un recuerdo delicado y sofisticado para el bautizo. La rosa mosqueta simboliza la esperanza y el inicio, un regalo de puro agradecimiento." },
    { id: 17, nombre: "Jabón oso letra", precio: 4100, imagen: "/68.png", categoria: "Religiosos", descripcion: "La fragancia de almendra evoca pureza y suavidad. Este jabón es el detalle ideal para un bautizo, agradeciendo a los padrinos y familia con un regalo natural." },
    { id: 18, nombre: "Jabón paloma llavero", precio: 4400, imagen: "/71.png", categoria: "Religiosos", descripcion: "Regalo de dulzura y protección. El jabón de miel es un recuerdo natural que representa los mejores deseos para el niño o la niña en su bautizo." },
   
    // --- Cumpleaños (Alegría y Celebración) ---
    { id: 21, nombre: "Jabón pie llavero", precio: 4800, imagen: "/69.png", categoria: "Cumpleaños", descripcion: "Personaliza el color y la fragancia para que combine con la temática de tu fiesta. Este jabón especial es el recuerdo más original de cumpleaños." },
    
    // --- Graduación (Éxito y Logro Elegante) ---
    { id: 26, nombre: "Jabón de Coco", precio: 4300, imagen: "/53.png", categoria: "Graduacion", descripcion: "El jabón de coco es un recuerdo tropical y alegre que celebra el éxito de la graduación. Perfecto para compartir la felicidad del logro con tus seres queridos." },
    { id: 27, nombre: "Jabón de Rosa Mosqueta", precio: 4700, imagen: "/57.png", categoria: "Graduacion", descripcion: "Un detalle elegante para agradecer. La rosa mosqueta es un recuerdo de graduación que denota aprecio y sofisticación para tus profesores y familiares." },
    { id: 28, nombre: "Jabón de Almendra", precio: 4100, imagen: "/24.jpg", categoria: "Graduacion", descripcion: "Fragancia dulce que simboliza el inicio de una nueva etapa. Este jabón de almendra es el recuerdo ideal para celebrar el fin de los estudios." },
    { id: 29, nombre: "Jabón de Miel", precio: 4400, imagen: "/32.jpg", categoria: "Graduacion", descripcion: "Regalo de prosperidad y buen augurio. El jabón de miel es un recuerdo natural para graduación que desea un futuro dulce y exitoso." },
    { id: 30, nombre: "Jabón de Naranja", precio: 4200, imagen: "/31.jpg", categoria: "Graduacion", descripcion: "Un toque cítrico que energiza el inicio profesional. Este jabón de naranja es un recuerdo vibrante para una graduación memorable." },

    // --- 15 Años (Elegancia y Celebración) ---
    { id: 41, nombre: "Vestido", precio: 4700, imagen: "/15-anos-1.webp", categoria: "15 Anos", descripcion: "Un recuerdo delicado y elegante para celebrar los 15 años, hecho a mano con ingredientes naturales." },
    { id: 42, nombre: "Jabón de Almendra", precio: 4100, imagen: "/24.jpg", categoria: "15 Anos", descripcion: "Fragancia dulce y suave, un detalle ideal para agradecer a los invitados de una quinceañera." },
    { id: 43, nombre: "Jabón de Rosa Mosqueta", precio: 4700, imagen: "/57.png", categoria: "15 Anos", descripcion: "Un recuerdo sofisticado para una noche especial, con aroma delicado y presentación elegante." },

    // --- Cristales Aromáticos ---
    { id: 44, nombre: "Cristal aromático Lavanda", precio: 3500, imagen: "/3.jpg", categoria: "Cristales Aromaticos", descripcion: "Cristales aromáticos con fragancia relajante de lavanda para perfumar tus espacios." },
    { id: 45, nombre: "Cristal aromático Naranja", precio: 3500, imagen: "/5.jpg", categoria: "Cristales Aromaticos", descripcion: "Un toque cítrico y fresco para tu hogar, hecho a mano y de aroma duradero." },
    { id: 46, nombre: "Cristal aromático Miel", precio: 3800, imagen: "/4.jpg", categoria: "Cristales Aromaticos", descripcion: "Aroma dulce y cálido en cristales perfumados, ideales para regalar." },

];

export { productosDestacados, productos };

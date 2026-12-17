/* ==========================================================
   LB Solutions — Contenido editable
   Todo el texto, productos, precios y fotos de la app viven aquí.
   Para actualizar el catálogo basta con editar este archivo.
   ========================================================== */

const IG = "https://www.instagram.com/lbsolutions2/";

window.LB = {
  empresa: {
    nombre: "LB Solutions",
    lema: "Iluminación y paisajismo",
    descripcion:
      "Soluciones para espacios y proyectos. Diseño, suministro e instalación de iluminación solar, industrial y paisajismo.",
    segmentos: ["Residencial", "Comercial", "Industrial"],
    whatsapp: "524464776166", // formato internacional para wa.me
    whatsappVisible: "446 477 6166",
    instagram: IG,
    instagramUser: "@lbsolutions2",
    cobertura: "Monterrey y área metropolitana",
    envios: "Envíos a toda la República Mexicana",
  },

  categorias: [
    { id: "todos", nombre: "Todo" },
    { id: "solar", nombre: "Luminarias solares" },
    { id: "industrial", nombre: "Reflectores industriales" },
    { id: "alumbrado", nombre: "Alumbrado público" },
    { id: "paisajismo", nombre: "Paisajismo" },
  ],

  productos: [
    {
      id: "solar-400",
      categoria: "solar",
      nombre: "Luminaria Solar 400W",
      resumen: "Potencia para patios, cocheras y terrenos sin pagar luz.",
      precio: 1899,
      cobertura: "Hasta 150 m²",
      etiqueta: "Más vendida",
      img: "assets/img/luminaria-solar-400w.jpg",
      specs: [
        ["Potencia", "400W"],
        ["Cobertura", "Hasta 150 m²"],
        ["Protección", "IP66 (lluvia, polvo y calor)"],
        ["Panel", "Solar independiente de alto rendimiento"],
        ["Encendido", "Automático al anochecer"],
        ["Incluye", "Control remoto y todo para instalar"],
      ],
      ideal: ["Residencias", "Patios", "Ranchos", "Terrenos", "Negocios"],
    },
    {
      id: "solar-500",
      categoria: "solar",
      nombre: "Luminaria Solar 500W",
      resumen: "Más alcance y autonomía para espacios medianos.",
      precio: 2199,
      cobertura: "Hasta 185 m²",
      img: "assets/img/luminaria-solar-500w.jpg",
      specs: [
        ["Potencia", "500W"],
        ["Cobertura", "Hasta 185 m²"],
        ["Protección", "IP66"],
        ["Energía", "100% solar, batería de larga duración"],
        ["Encendido", "Automático toda la noche"],
        ["Incluye", "Control remoto y todo para instalar"],
      ],
      ideal: ["Residencias", "Ranchos", "Terrenos", "Industria", "Vialidades"],
    },
    {
      id: "solar-600",
      categoria: "solar",
      nombre: "Luminaria Solar 600W",
      resumen: "La de mayor potencia para áreas amplias.",
      precio: 2499,
      cobertura: "Hasta 250 m²",
      etiqueta: "Máxima potencia",
      img: "assets/img/luminaria-solar-600w.jpg",
      specs: [
        ["Potencia", "600W"],
        ["Cobertura", "Hasta 250 m²"],
        ["Protección", "IP66"],
        ["Energía", "100% solar"],
        ["Encendido", "Automático al anochecer"],
        ["Incluye", "Control remoto y todo para instalar"],
      ],
      ideal: ["Bodegas", "Quintas", "Estacionamientos", "Calles"],
    },
    {
      id: "reflector-industrial",
      categoria: "industrial",
      nombre: "Reflectores industriales 300W–600W",
      resumen: "Alto rendimiento para naves, estacionamientos y grandes exteriores.",
      precio: null,
      cobertura: "Grandes áreas",
      img: "assets/img/reflectores-industriales.jpg",
      specs: [
        ["Potencias", "300W · 400W · 500W · 600W"],
        ["Uso", "Industrial y comercial"],
        ["Altura de montaje", "Probado a 6 m"],
        ["Servicio", "Asesoría, entrega e instalación"],
      ],
      ideal: ["Naves industriales", "Estacionamientos", "Patios de maniobra", "Comercios"],
    },
    {
      id: "alumbrado-solar",
      categoria: "alumbrado",
      nombre: "Alumbrado público solar",
      resumen: "Luz potente y segura para calles y fraccionamientos, sin cables.",
      precio: null,
      cobertura: "Por proyecto",
      etiqueta: "Proyectos",
      img: "assets/img/alumbrado-publico.jpg",
      specs: [
        ["Tipo", "Luminaria solar industrial con poste"],
        ["Encendido", "Automático toda la noche"],
        ["Consumo", "Cero electricidad"],
        ["Instalación", "Rápida, sin cableado"],
      ],
      ideal: ["Vialidades", "Fraccionamientos", "Parques", "Accesos"],
    },
    {
      id: "pasto-sintetico",
      categoria: "paisajismo",
      nombre: "Pasto sintético instalado",
      resumen: "De un espacio común a un área lista para disfrutar en familia.",
      precio: null,
      cobertura: "Por m²",
      img: "assets/img/pasto-sintetico.jpg",
      specs: [
        ["Incluye", "Preparación del terreno e instalación"],
        ["Resultado", "Área limpia, uniforme y práctica"],
        ["Mantenimiento", "Mínimo, sin riego"],
      ],
      ideal: ["Jardines", "Patios", "Áreas comunes", "Comercios"],
    },
  ],

  servicios: [
    {
      icono: "sun",
      titulo: "Iluminación solar",
      texto: "Venta e instalación de luminarias solares para hogares, ranchos, negocios e industria.",
    },
    {
      icono: "factory",
      titulo: "Proyectos de iluminación",
      texto: "Diseño y ejecución para vialidades, residenciales, comercios y naves industriales.",
    },
    {
      icono: "leaf",
      titulo: "Paisajismo",
      texto: "Pasto sintético y transformación de exteriores, desde la preparación hasta el resultado final.",
    },
    {
      icono: "wrench",
      titulo: "Instalación y revisiones",
      texto: "Instalación profesional, revisiones y soporte para que tu equipo siga funcionando.",
    },
  ],

  proyectos: [
    {
      titulo: "Cambio a luminaria solar industrial 400W",
      lugar: "Proyecto comercial",
      img: "assets/img/cambio-luminarias-400w.jpg",
      url: "https://www.instagram.com/lbsolutions2/p/DaTJumRlo73/",
    },
    {
      titulo: "Instalación de 6 luminarias 400W",
      lugar: "Instalación",
      img: "assets/img/instalacion-6-luminarias.jpg",
      url: "https://www.instagram.com/lbsolutions2/reel/DaQodvSqcTk/",
      video: true,
    },
    {
      titulo: "Reflector industrial solar 500W a 6 m",
      lugar: "Industrial",
      img: "assets/img/reflector-solar-500w-6m.jpg",
      url: "https://www.instagram.com/lbsolutions2/reel/DXnTr8BDbC0/",
      video: true,
    },
    {
      titulo: "Pasto sintético en residencia",
      lugar: "Residencial",
      img: "assets/img/pasto-sintetico.jpg",
      url: "https://www.instagram.com/lbsolutions2/reel/DduhlBeK2pr/",
      video: true,
    },
    {
      titulo: "Luminaria solar LED 500W entregada",
      lugar: "Cliente satisfecho",
      img: "assets/img/entrega-luminaria-500w.jpg",
      url: "https://www.instagram.com/lbsolutions2/p/Da2-5Vnlrv4/",
    },
    {
      titulo: "Alumbrado público solar sin cables",
      lugar: "Vialidades",
      img: "assets/img/alumbrado-solar-sin-cables.jpg",
      url: "https://www.instagram.com/lbsolutions2/reel/DXaR8WLjQhC/",
      video: true,
    },
  ],

  pasos: [
    { titulo: "Asesoría", texto: "Nos cuentas tu espacio y te recomendamos la opción ideal." },
    { titulo: "Cotización", texto: "Recibes tu propuesta por WhatsApp, clara y sin rodeos." },
    { titulo: "Entrega", texto: "Stock disponible y entrega inmediata en Monterrey." },
    { titulo: "Instalación", texto: "Lo dejamos instalado, probado y listo para operar." },
  ],

  faq: [
    {
      q: "¿Las luminarias solares necesitan electricidad?",
      a: "No. Se cargan con el sol durante el día y encienden automáticamente al anochecer. No generan recibo de luz.",
    },
    {
      q: "¿Qué incluye cada luminaria?",
      a: "Luminaria, panel solar independiente, control remoto y los accesorios necesarios para instalarla.",
    },
    {
      q: "¿Aguantan lluvia y calor?",
      a: "Sí. Cuentan con protección IP66 contra lluvia, polvo y altas temperaturas.",
    },
    {
      q: "¿Hacen la instalación?",
      a: "Sí. Te asesoramos, entregamos el equipo y lo dejamos instalado. Cobertura en Monterrey y área metropolitana.",
    },
    {
      q: "¿Envían fuera de Monterrey?",
      a: "Sí, hacemos envíos a toda la República Mexicana.",
    },
  ],
};

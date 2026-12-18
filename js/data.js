/* ==========================================================
   LB Solutions — Contenido editable
   Todo el texto, productos, precios y fotos de la app viven aquí.
   El catálogo de aquí es la base: desde el centro de control
   (Ajustes → Catálogo) se pueden cambiar precios, textos y fotos,
   ocultar productos o agregar nuevos sin tocar este archivo.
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
    { id: "solar", nombre: "Lámparas solares" },
    { id: "industrial", nombre: "Reflectores TITAN" },
    { id: "alumbrado", nombre: "Alumbrado público" },
    { id: "paisajismo", nombre: "Paisajismo" },
  ],

  // Catálogo solar actualizado (precios en MXN del catálogo del cliente)
  productos: [
    {
      id: "solar-30w",
      categoria: "solar",
      nombre: "Lámpara solar LED 30W",
      resumen: "Con sensor de movimiento para entradas, pasillos y cocheras.",
      precio: 699,
      cobertura: "Hasta 12 h de luz",
      etiqueta: "Con sensor",
      img: "assets/img/prod-solar-30w.webp",
      specs: [
        ["Potencia", "30W"],
        ["Temperatura de color", "6000–7000 K (luz blanca)"],
        ["Batería", "3.2 V · 6000 mAh"],
        ["Material", "ABS resistente, IP66"],
        ["Uso", "Exterior"],
        ["Vida útil", "50,000 horas"],
        ["Sensor", "De movimiento"],
        ["Autonomía", "Hasta 12 h de luz"],
        ["Incluye", "Tubo y taquetes para instalar"]
      ],
      ideal: ["Entradas", "Pasillos", "Cocheras", "Bardas"]
    },
    {
      id: "solar-60w",
      categoria: "solar",
      nombre: "Lámpara solar LED 60W con control",
      resumen: "Control remoto y varios modos de iluminación.",
      precio: 899,
      cobertura: "Hasta 12 h de luz",
      img: "assets/img/prod-solar-60w.webp",
      specs: [
        ["Potencia", "60W"],
        ["Temperatura de color", "6000–7000 K (luz blanca)"],
        ["Batería", "3.2 V · 6000 mAh"],
        ["Material", "ABS resistente, IP66"],
        ["Uso", "Exterior"],
        ["Vida útil", "50,000 horas"],
        ["Control", "Remoto, varios modos de iluminación"],
        ["Autonomía", "Hasta 12 h de luz"],
        ["Incluye", "Tubo y taquetes para instalar"]
      ],
      ideal: ["Patios", "Jardines", "Cocheras", "Negocios"]
    },
    {
      id: "solar-90w",
      categoria: "solar",
      nombre: "Lámpara solar LED 90W suburbana",
      resumen: "Alumbrado para calles privadas y accesos, 9,100 lúmenes.",
      precio: 1140,
      cobertura: "Hasta 12 h de luz",
      img: "assets/img/prod-solar-90w.webp",
      specs: [
        ["Potencia", "90W"],
        ["Temperatura de color", "6000–7000 K (luz blanca)"],
        ["Batería", "3.2 V · 6000 mAh"],
        ["Material", "ABS resistente, IP66"],
        ["Uso", "Exterior"],
        ["Vida útil", "50,000 horas"],
        ["Lúmenes", "9,100 lm"],
        ["Modos", "Varios modos de iluminación"],
        ["Autonomía", "Hasta 12 h de luz"],
        ["Incluye", "Tubo y taquetes para instalar"]
      ],
      ideal: ["Calles privadas", "Accesos", "Ranchos", "Estacionamientos"]
    },
    {
      id: "solar-120w",
      categoria: "solar",
      nombre: "Lámpara solar LED 120W suburbana",
      resumen: "15,200 lúmenes para vialidades, instalada a 6–8 m.",
      precio: 1360,
      cobertura: "Hasta 12–14 h de luz",
      etiqueta: "Alumbrado",
      img: "assets/img/prod-solar-120w.webp",
      specs: [
        ["Potencia", "120W"],
        ["Temperatura de color", "6000–7000 K (luz blanca)"],
        ["Batería", "3.2 V · 6000 mAh"],
        ["Material", "ABS resistente, IP66"],
        ["Uso", "Exterior"],
        ["Vida útil", "50,000 horas"],
        ["Lúmenes", "15,200 lm"],
        ["Altura recomendada", "6–8 m"],
        ["Autonomía", "Hasta 12–14 h de luz"],
        ["Incluye", "Tubo y taquetes para instalar"]
      ],
      ideal: ["Vialidades", "Fraccionamientos", "Parques", "Estacionamientos"]
    },
    {
      id: "solar-180w",
      categoria: "solar",
      nombre: "Lámpara solar LED 180W suburbana",
      resumen: "La más potente de la línea: 17,000 lúmenes a 7–10 m.",
      precio: 1720,
      cobertura: "Hasta 12–14 h de luz",
      img: "assets/img/prod-solar-180w.webp",
      specs: [
        ["Potencia", "180W"],
        ["Temperatura de color", "6000–7000 K (luz blanca)"],
        ["Batería", "3.2 V · 6000 mAh"],
        ["Material", "ABS resistente, IP66"],
        ["Uso", "Exterior"],
        ["Vida útil", "50,000 horas"],
        ["Lúmenes", "17,000 lm"],
        ["Altura recomendada", "7–10 m"],
        ["Autonomía", "Hasta 12–14 h de luz"],
        ["Incluye", "Tubo y taquetes para instalar"]
      ],
      ideal: ["Avenidas", "Fraccionamientos", "Naves", "Patios de maniobra"]
    },
    {
      id: "titan-400",
      categoria: "industrial",
      nombre: "TITAN 400 · Reflector solar 400W",
      resumen: "Reflector industrial con panel independiente para patios, cocheras y terrenos.",
      precio: 2160,
      cobertura: "Hasta 150 m²",
      etiqueta: "Más vendido",
      img: "assets/img/prod-titan-400.webp",
      specs: [
        ["Potencia", "400W"],
        ["Cobertura", "Hasta 150 m²"],
        ["Panel", "Solar independiente"],
        ["Temperatura de color", "6000–7000 K (luz blanca)"],
        ["Batería", "6000 mAh"],
        ["Material", "ABS resistente, IP66"],
        ["Altura recomendada", "7–10 m"],
        ["Autonomía", "12–14 horas de luz continua"],
        ["Vida útil", "50,000 horas"],
        ["Incluye", "Tubo y taquetes para instalar"]
      ],
      ideal: ["Residencias", "Patios", "Ranchos", "Terrenos", "Negocios"]
    },
    {
      id: "titan-500",
      categoria: "industrial",
      nombre: "TITAN 500 · Reflector solar 500W",
      resumen: "Más alcance y autonomía para espacios medianos.",
      precio: 2399,
      cobertura: "Hasta 185 m²",
      img: "assets/img/prod-titan-500.webp",
      specs: [
        ["Potencia", "500W"],
        ["Cobertura", "Hasta 185 m²"],
        ["Panel", "Solar independiente"],
        ["Temperatura de color", "6000–7000 K (luz blanca)"],
        ["Batería", "6000 mAh"],
        ["Material", "ABS resistente, IP66"],
        ["Altura recomendada", "7–10 m"],
        ["Autonomía", "12–14 horas de luz continua"],
        ["Vida útil", "50,000 horas"],
        ["Incluye", "Tubo y taquetes para instalar"]
      ],
      ideal: ["Ranchos", "Terrenos", "Industria", "Vialidades"]
    },
    {
      id: "titan-600",
      categoria: "industrial",
      nombre: "TITAN 600 · Reflector solar 600W",
      resumen: "El de mayor potencia para áreas amplias.",
      precio: 2740,
      cobertura: "Hasta 250 m²",
      etiqueta: "Máxima potencia",
      img: "assets/img/prod-titan-600.webp",
      specs: [
        ["Potencia", "600W"],
        ["Cobertura", "Hasta 250 m²"],
        ["Panel", "Solar independiente"],
        ["Temperatura de color", "6000–7000 K (luz blanca)"],
        ["Batería", "6000 mAh"],
        ["Material", "ABS resistente, IP66"],
        ["Altura recomendada", "7–10 m"],
        ["Autonomía", "12–14 horas de luz continua"],
        ["Vida útil", "50,000 horas"],
        ["Incluye", "Tubo y taquetes para instalar"]
      ],
      ideal: ["Bodegas", "Quintas", "Estacionamientos", "Calles"]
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
      a: "La luminaria con su panel solar, más tubo y taquetes para instalarla. Los modelos de 60W y TITAN incluyen control remoto.",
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

/* ---------- Catálogo editable desde el centro de control ----------
   Las filas guardadas ({id, datos, visible}) reemplazan al producto con el
   mismo id o se agregan al final. LB.catalogoCompleto incluye los ocultos. */
(() => {
  const LB = window.LB;
  LB.productosBase = LB.productos.map((p) => ({ ...p }));

  LB.aplicarCatalogo = (filas = []) => {
    const porId = new Map(filas.map((f) => [f.id, f]));
    const lista = LB.productosBase.map((p) => {
      const f = porId.get(p.id);
      return f ? { ...p, ...f.datos, id: p.id, visible: f.visible !== false, editado: true } : { ...p, visible: true };
    });
    for (const f of filas) {
      if (!LB.productosBase.some((p) => p.id === f.id)) lista.push({ specs: [], ideal: [], ...f.datos, id: f.id, visible: f.visible !== false, nuevo: true });
    }
    LB.catalogoCompleto = lista;
    LB.productos = lista.filter((p) => p.visible);
    return LB.productos;
  };
  LB.aplicarCatalogo();

  // Sitio público: lee el catálogo guardado (Supabase o, en modo demostración, este navegador)
  LB.cargarCatalogo = async () => {
    let filas = [];
    try {
      const { SUPABASE_URL: url, SUPABASE_ANON_KEY: key } = await import("../admin/config.js");
      if (url && key) {
        const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/productos?select=id,datos,visible&order=created_at`, { headers: { apikey: key } });
        if (!r.ok) throw new Error(r.status);
        filas = await r.json();
      } else {
        filas = (JSON.parse(localStorage.getItem("lb-demo-db") || "{}").productos) || [];
      }
    } catch (e) {
      console.warn("Catálogo: se usa el de js/data.js", e);
      return LB.productos;
    }
    return LB.aplicarCatalogo(filas);
  };
})();

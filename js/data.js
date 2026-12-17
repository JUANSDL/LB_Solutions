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
      img: "https://scontent.cdninstagram.com/v/t51.82787-15/724261714_17864969850632461_6413727264346771064_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=102&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0FST1VTRUxfSVRFTS5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=dUqy_YYRUqsQ7kNvwHoy4Fv&_nc_oc=Ado9xf2KOmBYGWFj_E_xkqpYEna-ChhLKWFBqlHIF1wColJRxrFfH9WHV7altXu8mn0&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlFBUKLDwVChUCAAAA&oh=00_AQWs65oIwAhJXq-D1jqH2K9lLqwgtRXuNj-WejxjGgdNtg&oe=6B29BF18",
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
      img: "https://scontent.cdninstagram.com/v/t51.82787-15/773723989_17871558621632461_3070945561557005407_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=107&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=NqHN8uTLORQQ7kNvwHPCr1d&_nc_oc=AdqqLnCYPiULYPdgLnFa73KmwhJU7DXE6-FucuWxYN0QJsJ5PWOq5ZNMVCamAEyHcaw&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQXe7Uz7Ya_ReikP8UcyYMeTM3zAdRuOTzrWZSLGem-zKg&oe=6B29DC04",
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
      img: "https://scontent.cdninstagram.com/v/t51.82787-15/724597736_17865083940632461_6402910048739864658_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=107&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=HF--4eFdmEQQ7kNvwFWKCJl&_nc_oc=Adq_HKDDtk7jengv_raXultL65gNHTwaEiqy0N-yKo1L4hNB1WgrPnA2n8-mJAyH3ZQ&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQUMM9UdHDYr9Ra0XXk7_o5OmSuejxYi9TYtq_aC8sgrYw&oe=6B29D9E0",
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
      img: "https://scontent.cdninstagram.com/v/t51.82787-15/890717097_17880928887632461_2590979653824951548_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=106&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=JJfum3AWpmgQ7kNvwFLKp3g&_nc_oc=AdquYNWCIZ-NwEFPtaCJS9eqV5iWXmxeEvPITSQ4OSDvdnYeahvXJJO0eqPcpB3kQf4&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQXN2_wnR45BP2Y3XjcT-oFtAjtlbzguBrsYEDZRJWccQQ&oe=6B29CB51",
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
      img: "https://scontent.cdninstagram.com/v/t51.82787-15/774361766_17871561303632461_8702885476441885644_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=110&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=SUJy29tk71AQ7kNvwE3Pr0X&_nc_oc=AdqvnRdyQqe96cHv2GnYsarWPmDeW5JnQrrNDhrYzRGyCvBYnEcdeXwdlZvTZGZD4Yo&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlAhUKLDwVChUCAAAA&oh=00_AQVRyxJ99XeA7RKQXs43Z4WXUDG9wvJ8DbMohl3_IxD2Zw&oe=6B29C3B2",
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
      img: "https://scontent.cdninstagram.com/v/t51.82787-15/825276475_17876324988632461_1509011908412456909_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=106&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=XodksRxu9YEQ7kNvwHbMk3-&_nc_oc=AdruD8YSJgzqEwmvIucDObAkHmtT-HcLSub9v4CGr-cs4OF9eJqHkRcwXXci7R2GJNc&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlBhUKLDwVChUOAAAA&oh=00_AQWNXlq6LtflgPr86wTkJYnp8Bq2zxYtFrZotgffTEZAaw&oe=6B29CB5E",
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
      img: "https://scontent.cdninstagram.com/v/t51.82787-15/731040612_17866875540632461_8615623778229356783_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=108&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0FST1VTRUxfSVRFTS5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=MiHSdcrPLXMQ7kNvwHvfdoL&_nc_oc=Adpa3P6Mr0fsgzawjdN7_iruqVoTcH7X2guUIV84rBPkLqnLGhR-zA-YYTmauSwkRDQ&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlFBUKLDwVChUCAAAA&oh=00_AQXY84lhEqkTpaLY5h_dMyLgXnhAMQuO_0TGJXDtZ3HKMQ&oe=6B29E749",
      url: "https://www.instagram.com/lbsolutions2/p/DaTJumRlo73/",
    },
    {
      titulo: "Instalación de 6 luminarias 400W",
      lugar: "Instalación",
      img: "https://scontent.cdninstagram.com/v/t51.71878-15/729664048_986407430697625_1967698158332144666_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=105&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=CCMaxMLpkqoQ7kNvwFgOUet&_nc_oc=AdqzngFKBKEW1n9-nW8ZU1Zfbj6u9QCroHIKrDOCJ6SKEZt2puD72G4Gy1A72uKw-ec&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlBhUKLDwVChUIAAAA&oh=00_AQVW5_Wr3KFNAbsygyXkiz8Ayo4fUD1bZrF6c4XXZO3_hQ&oe=6B29C0A1",
      url: "https://www.instagram.com/lbsolutions2/reel/DaQodvSqcTk/",
      video: true,
    },
    {
      titulo: "Reflector industrial solar 500W a 6 m",
      lugar: "Industrial",
      img: "https://scontent.cdninstagram.com/v/t51.82787-15/683566492_17859189312632461_1854283329885781914_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=106&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=c_ldFnBBPlQQ7kNvwEXGI-k&_nc_oc=Adq0QkTzJ0ItDaQZljrs-R7VHQbE3M1KhPulgjaVamvbCp20ts0HRv6DwVKD95BQlXU&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlBhUKLDwVChUEAAAA&oh=00_AQU55Sdqg8Y1fHJ7HHh-30ibVGpZBe_HcMbM73E2n8MfKQ&oe=6B29E00B",
      url: "https://www.instagram.com/lbsolutions2/reel/DXnTr8BDbC0/",
      video: true,
    },
    {
      titulo: "Pasto sintético en residencia",
      lugar: "Residencial",
      img: "https://scontent.cdninstagram.com/v/t51.82787-15/825276475_17876324988632461_1509011908412456909_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=106&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=XodksRxu9YEQ7kNvwHbMk3-&_nc_oc=AdruD8YSJgzqEwmvIucDObAkHmtT-HcLSub9v4CGr-cs4OF9eJqHkRcwXXci7R2GJNc&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlBhUKLDwVChUOAAAA&oh=00_AQWNXlq6LtflgPr86wTkJYnp8Bq2zxYtFrZotgffTEZAaw&oe=6B29CB5E",
      url: "https://www.instagram.com/lbsolutions2/reel/DduhlBeK2pr/",
      video: true,
    },
    {
      titulo: "Luminaria solar LED 500W entregada",
      lugar: "Cliente satisfecho",
      img: "https://scontent.cdninstagram.com/v/t51.82787-15/745357264_17868434883632461_5397782079112648985_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=106&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0FST1VTRUxfSVRFTS5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=6bNtE8sMjz8Q7kNvwG4A2QM&_nc_oc=Ado7Yzi1UH2D4pOY7bSpLiO0AF5TdDB2xW46riGHxLw2NIKADvsLWgTzs1oPFU1Sl8s&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlFBUKLDwVChUCAAAA&oh=00_AQXEqTnCoA4haryB-K0u_27uHyhcIee-_u4riH2up8eLiA&oe=6B29D776",
      url: "https://www.instagram.com/lbsolutions2/p/Da2-5Vnlrv4/",
    },
    {
      titulo: "Alumbrado público solar sin cables",
      lugar: "Vialidades",
      img: "https://scontent.cdninstagram.com/v/t51.71878-15/671780104_4378529855792030_1311940304316286448_n.jpg?stp=dst-jpg_e35_s640x640_tt6&_nc_cat=104&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=IwtKXfoYO_0Q7kNvwFoqXhR&_nc_oc=AdrncrQp4Ep1tuOrZbaN_5g_4RcvbtgKZbEt95n7FUI4_9c7Q2z3ar8Zbq2H0MqKc94&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=0ICms7P9eKzyuJUfxR7Crg&_nc_ss=79789&_nc_ct=FQQlBhUKLDwVChUIAAAA&oh=00_AQW3HCAF48QnEeZ1VUbDW1Twmw_cpta2oqF_W2yFfrb7ng&oe=6B29E867",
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

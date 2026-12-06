export const portfolioData = [
  {
    "title": "Sobre mí",
    "description": "Desarrollador Full Stack Junior",
    "intro": [
      "Soy desarrollador de software junior en Lean Solutions Group , donde trabajo en equipos ágiles junto a desarrolladores con más experiencia, entregando soluciones eficientes y fáciles de mantener.",
      "En paralelo estudio el Técnico Laboral en Desarrollo de Software en Campuslands (Floridablanca). Empecé con HTML, CSS y JavaScript, pasé por Python y bases de datos, y ahora construyo backend con Java y Spring Boot : autenticación, seguridad, persistencia en MySQL y arquitectura MVC.",
      "Me gusta que el código se entienda a la primera, que los datos estén bien normalizados y que lo repetitivo se automatice, con n8n y herramientas de IA donde realmente aportan."
    ],
    "photo": "../assets/FOTO.png"
  },
  {
    "title": "Proyectos",
    "description": "Explora mis proyectos y sus repositorios.",
    "cards": [
      {
        "title": "CampusTech Hub",
        "description": "Proyecto colaborativo: implementación backend de talleres, mentorías e inscripciones. Gestión de cupos, estados y restricciones de inscripción; pruebas con Swagger y Postman.",
        "tags": [
          "Java 21",
          "Spring Boot",
          "MySQL",
          "JWT",
          "REST API"
        ],
        "url": "https://github.com/BrayanStevenRianoFuentesADSO/CampusTech/tree/feat/luisabreo-workshops",
        "facts": [
          "Módulos 2.2 y 2.3: Workshops y Enrollments",
          "Roles ADMIN y USER"
        ]
      },
      {
        "title": "Minga",
        "description": "Banco de tiempo vecinal Aplicación donde los vecinos intercambian horas de servicio en lugar de dinero. Parte del proyecto Directorio de Funcionarios y reutiliza su login, registro y seguridad.",
        "tags": [
          "Java",
          "Spring Boot",
          "Spring Security",
          "MySQL"
        ],
        "url": "https://github.com/LuisAlejandroAbreo/SpringBoot",
        "facts": [
          "Modelo de datos 6 entidades relacionadas",
          "Seguridad Registro e inicio de sesión con Spring Security",
          "Persistencia MySQL"
        ]
      },
      {
        "title": "Directorio de Funcionarios",
        "description": "Acceso protegido con autenticación Directorio web con registro de usuarios, inicio de sesión y bloqueo temporal de la cuenta después de tres intentos fallidos. Las contraseñas se validan con mensajes claros para quien las escribe.",
        "tags": [
          "Java",
          "Spring Boot",
          "Spring Security",
          "MySQL"
        ],
        "url": "https://github.com/LuisAlejandroAbreo/directorio-funcionarios-login",
        "facts": [
          "Control de acceso Bloqueo por tiempo tras 3 intentos fallidos",
          "Validaciones Reglas de contraseña con mensajes",
          "Persistencia Usuarios guardados en base de datos"
        ]
      },
      {
        "title": "ERP Colegio Little Horizons",
        "description": "Sistema de gestión en Java ERP para un colegio, desarrollado como aplicación Java de consola con arquitectura MVC, conexión a MySQL y generación de facturas en PDF.",
        "tags": [
          "Java",
          "MVC",
          "MySQL",
          "NetBeans"
        ],
        "url": "https://github.com/LuisAlejandroAbreo/LittleHorizonsERP-Campus",
        "facts": [
          "Arquitectura Modelo, Vista y Controlador",
          "Base de datos MySQL, con script SQL incluido",
          "Reportes Facturas exportadas a PDF"
        ]
      },
      {
        "title": "Gestión de base de datos inmobiliaria",
        "description": "Modelo entidad-relación normalizado para renta y venta de inmuebles, con roles y permisos de usuario, stored procedures, UDFs, triggers de auditoría y eventos programados.",
        "tags": [
          "MySQL",
          "DBeaver",
          "Triggers",
          "Stored Procedures"
        ],
        "url": "https://github.com/LuisAlejandroAbreo/Sistema_de_Gesti-n_Inmobiliaria",
        "facts": []
      },
      {
        "title": "AgendaBot: bot de Telegram con n8n",
        "description": "Bot para gestionar citas, hábitos y listas con operaciones CRUD completas. Flujos en n8n conectados a la API de Telegram y a Google Sheets, con manejo de excepciones y validación de entradas.",
        "tags": [
          "n8n",
          "Telegram API",
          "Google Sheets",
          "IA"
        ],
        "url": "https://github.com/LuisAlejandroAbreo/Proyecto_IA_Nivel1_LuisAbreo",
        "facts": []
      },
      {
        "title": "Web Infusión",
        "description": "Plataforma de venta de café maquetada con prompts de IA y refactorizada a mano para cumplir estándares web y diseño responsive.",
        "tags": [
          "JavaScript",
          "HTML5",
          "CSS3",
          "Prompt engineering"
        ],
        "url": "https://github.com/LuisAlejandroAbreo/Web-de-Infusion",
        "facts": []
      },
      {
        "title": "Plataforma e-commerce de moda",
        "description": "Tienda con carrito interactivo, filtros de búsqueda y panel de administración con CRUD de productos y filtros de ventas mensuales. Hecha con JavaScript vanilla, Web Components y localStorage.",
        "tags": [
          "JavaScript ES6+",
          "HTML5",
          "CSS3"
        ],
        "url": "https://github.com/LuisAlejandroAbreo/ECommerce-LuisAbreo",
        "facts": []
      },
      {
        "title": "UberX SpaceX: reservas espaciales",
        "description": "Aplicación web temática de viajes espaciales: reservas, consulta de precios, historial de viajes, recibos y simulación de pago con tokens. Diseño responsive.",
        "tags": [
          "HTML5",
          "CSS3",
          "UX/UI"
        ],
        "url": "https://github.com/LuisAlejandroAbreo/UberX-SpaceX-",
        "facts": []
      },
      {
        "title": "Mini sistema de reservas de salas y aulas",
        "description": "Gestión centralizada de reservas que evita conflictos de horario en una misma sala. Desarrollado en equipo con Scrum, GitFlow, pull requests y code review.",
        "tags": [
          "Python",
          "SQLite3",
          "Tkinter",
          "GitFlow"
        ],
        "url": "https://github.com/LuisAlejandroAbreo/Mini_sistema_de_reservas_de_salas-aulas",
        "facts": []
      },
      {
        "title": "Sistema de gestión de préstamo de herramientas",
        "description": "CRUD para un taller de mantenimiento: registra herramientas, controla préstamos y devoluciones y genera reportes de disponibilidad, con persistencia en JSON y código modular.",
        "tags": [
          "Python",
          "JSON",
          "Clean Code"
        ],
        "url": "https://github.com/LuisAlejandroAbreo/proyecto-1",
        "facts": []
      }
    ]
  },
  {
    "title": "Tecnologías",
    "description": "Mi stack técnico",
    "cards": [
      {
        "title": "Backend",
        "tags": [
          "Java",
          "Spring Boot",
          "Spring Security",
          "Maven",
          "Python"
        ]
      },
      {
        "title": "Frontend",
        "tags": [
          "JavaScript",
          "HTML5",
          "CSS3"
        ]
      },
      {
        "title": "Bases de datos",
        "tags": [
          "MySQL",
          "SQLite",
          "DBeaver",
          "Stored Procedures y Triggers"
        ]
      },
      {
        "title": "Automatización e IA",
        "tags": [
          "n8n",
          "API de Telegram",
          "Prompt engineering"
        ]
      },
      {
        "title": "Herramientas y método",
        "tags": [
          "Git y GitHub",
          "GitFlow",
          "VS Code",
          "NetBeans",
          "Linux",
          "Scrum y Kanban"
        ]
      }
    ]
  },
  {
    "title": "GitHub",
    "description": "Repositorios seleccionados del portafolio.",
    "links": [
      {
        "title": "Perfil GitHub",
        "url": "https://github.com/LuisAlejandroAbreo"
      },
      {
        "title": "CampusTech Hub",
        "url": "https://github.com/BrayanStevenRianoFuentesADSO/CampusTech/tree/feat/luisabreo-workshops"
      },
      {
        "title": "Minga",
        "url": "https://github.com/LuisAlejandroAbreo/SpringBoot"
      },
      {
        "title": "Directorio de Funcionarios",
        "url": "https://github.com/LuisAlejandroAbreo/directorio-funcionarios-login"
      },
      {
        "title": "ERP Colegio Little Horizons",
        "url": "https://github.com/LuisAlejandroAbreo/LittleHorizonsERP-Campus"
      },
      {
        "title": "Gestión de base de datos inmobiliaria",
        "url": "https://github.com/LuisAlejandroAbreo/Sistema_de_Gesti-n_Inmobiliaria"
      },
      {
        "title": "AgendaBot: bot de Telegram con n8n",
        "url": "https://github.com/LuisAlejandroAbreo/Proyecto_IA_Nivel1_LuisAbreo"
      },
      {
        "title": "Web Infusión",
        "url": "https://github.com/LuisAlejandroAbreo/Web-de-Infusion"
      },
      {
        "title": "Plataforma e-commerce de moda",
        "url": "https://github.com/LuisAlejandroAbreo/ECommerce-LuisAbreo"
      },
      {
        "title": "UberX SpaceX: reservas espaciales",
        "url": "https://github.com/LuisAlejandroAbreo/UberX-SpaceX-"
      },
      {
        "title": "Mini sistema de reservas de salas y aulas",
        "url": "https://github.com/LuisAlejandroAbreo/Mini_sistema_de_reservas_de_salas-aulas"
      },
      {
        "title": "Sistema de gestión de préstamo de herramientas",
        "url": "https://github.com/LuisAlejandroAbreo/proyecto-1"
      }
    ]
  },
  {
    "title": "Trayectoria",
    "description": "Experiencia y formación según mi portafolio.",
    "cards": [
      {
        "title": "Desarrollador de Software Junior",
        "description": "Actualidad · Lean Solutions Group · Desarrollo en equipos ágiles junto a desarrolladores con experiencia, con foco en optimización de código, diseño de bases de datos relacionales y automatización de flujos con IA."
      },
      {
        "title": "Técnico Laboral en Desarrollo de Software",
        "description": "Enero 2026 – Actualidad · Campuslands, Floridablanca, Santander · Proyectos reales con Python, JavaScript, MySQL, n8n y, más recientemente, Java y Spring Boot."
      },
      {
        "title": "Bachiller Académico",
        "description": "2019 · Colegio INEM Custodio García Rovira"
      },
      {
        "title": "Educación secundaria",
        "description": "2014 – 2018 · Colegio La Presentación, Chinácota"
      }
    ]
  },
  {
    "title": "Contacto",
    "description": "Oportunidades, proyectos y colaboraciones.",
    "links": [
      {
        "title": "GitHub",
        "url": "https://github.com/LuisAlejandroAbreo"
      },
      {
        "title": "LinkedIn",
        "url": "https://co.linkedin.com/in/luis-alejandro-abreo-carrillo-25a896344"
      },
      {
        "title": "Correo",
        "url": "https://mail.google.com/mail/?view=cm&fs=1&to=alejandro.abreo39@gmail.com"
      },
      {
        "title": "Hoja de vida",
        "url": "https://drive.google.com/file/d/15tBeCpgmcScxZXH5rbcfQbv-ezvPItgQ/view?usp=sharing"
      }
    ]
  }
];

/**
 * VERDANT — Datos centralizados del portafolio y CV digital
 * Autor: Luis Fernando Santos Guerrero
 * Nota: Todos los datos aquí contenidos corresponden exclusivamente a información real confirmada.
 */

window.PORTFOLIO_DATA = {
  brand: {
    name: "VERDANT",
    tagline: "Sistemas, Redes & Desarrollo",
    year: 2026
  },

  profile: {
    fullName: "Luis Fernando Santos Guerrero",
    shortName: "Luis Fernando Santos",
    role: "Estudiante de Ingeniería en Informática (7.º semestre)",
    headline: "Infraestructura de Redes, Servidores y Desarrollo Web",
    location: "Irapuato, Guanajuato, México",
    phone: "462 245 9340",
    email: "santosguerrerol58@gmail.com",
    cvPath: "assets/docs/CV_Harvard.pdf",
    heroSummary:
      "Estudiante de séptimo semestre de Ingeniería en Informática en el ITESI con formación previa como Técnico en Mecatrónica. Especializado en configuración de redes de datos, administración de servidores Windows Server, bases de datos relacionales y desarrollo web.",
    interests: [
      "Redes de computadoras",
      "Administración de servidores",
      "Ciberseguridad",
      "Bases de datos relacionales",
      "Desarrollo web",
      "Cómputo en la nube",
      "Inteligencia artificial"
    ],
    aboutParagraphs: [
      "Soy estudiante de séptimo semestre de Ingeniería en Informática en el Instituto Tecnológico Superior de Irapuato (ITESI), con formación previa como Técnico en Mecatrónica en el CECyTE Guanajuato, Plantel Irapuato.",
      "Mi interés por la tecnología combina el funcionamiento físico de los circuitos y sistemas con la conectividad de redes, la administración de servidores (Active Directory, DNS, GPO, CA/HTTPS, IIS, FTP y NFS), el diseño de bases de datos relacionales y el desarrollo de aplicaciones web y de escritorio.",
      "Me caracterizo por la responsabilidad, la puntualidad, la perseverancia al resolver fallas técnicas y el trabajo colaborativo. Busco integrarme en prácticas profesionales, residencias o un puesto en Soporte TI, Administración de Redes o Desarrollo Web donde pueda aportar soluciones estables y seguir creciendo profesionalmente."
    ],
    strengths: [
      {
        title: "Compromiso y perseverancia",
        description: "Enfoque constante para investigar y resolver problemas técnicos complejos hasta lograr soluciones estables."
      },
      {
        title: "Responsabilidad y puntualidad",
        description: "Cumplimiento riguroso de acuerdos, documentación y entregas dentro de equipos de trabajo."
      },
      {
        title: "Comunicación y colaboración",
        description: "Disposición para escuchar, coordinar tareas técnicas y apoyar a otros integrantes en proyectos académicos."
      }
    ]
  },

  education: [
    {
      institution: "Instituto Tecnológico Superior de Irapuato (ITESI)",
      degree: "Ingeniería en Informática",
      status: "7.º semestre en curso",
      period: "En curso — Graduación esperada: Agosto 2027",
      location: "Irapuato, Guanajuato",
      highlights: [
        "Áreas relevantes: Redes de computadoras, administración de servidores, bases de datos relacionales y desarrollo de aplicaciones web."
      ]
    },
    {
      institution: "CECyTE Guanajuato, Plantel Irapuato",
      degree: "Técnico en Mecatrónica",
      status: "Egresado",
      period: "Egreso: Junio 2022",
      location: "Irapuato, Guanajuato",
      highlights: [
        "Reconocimiento: 1.º Lugar en la 1.ª Edición de la Feria de Mecatrónica (junio 2022) con proyecto de proyección 3D de maquinaria en realidad aumentada."
      ]
    }
  ],

  certifications: [
    {
      name: "Technical Support Fundamentals",
      issuer: "Google / Coursera"
    },
    {
      name: "Google AI Essentials",
      issuer: "Google"
    },
    {
      name: "Foundations of Digital Marketing and E-commerce",
      issuer: "Google / Coursera"
    }
  ],

  skillCategories: [
    {
      id: "programacion",
      title: "Programación",
      icon: "code",
      description: "Desarrollo de lógica de negocio, interfaces de escritorio y scripts funcionales.",
      items: ["Python", "C#", "JavaScript", "PHP", "Visual Basic"]
    },
    {
      id: "web",
      title: "Desarrollo Web",
      icon: "globe",
      description: "Construcción de interfaces responsivas, paneles administrativos y estructura semántica.",
      items: ["HTML5", "CSS3", "AdminLTE"]
    },
    {
      id: "bases-datos",
      title: "Bases de Datos",
      icon: "database",
      description: "Diseño relacional, consultas SQL y flujos de integración y transformación de datos.",
      items: ["MySQL", "SQL Server", "MariaDB", "SSIS (ETL)", "Diseño relacional"]
    },
    {
      id: "redes",
      title: "Redes e Infraestructura",
      icon: "network",
      description: "Simulación de topologías, direccionamiento IPv4/IPv6 y administración de sistemas.",
      items: ["Cisco Packet Tracer", "IPv4 / IPv6", "Routers y Switches", "Windows Server 2022", "Ubuntu Server"]
    },
    {
      id: "servicios",
      title: "Servicios y Sistemas",
      icon: "server",
      description: "Despliegue de servicios empresariales, control de acceso, certificados y compartición.",
      items: ["Active Directory (AD DS)", "DNS", "GPO", "CA / HTTPS", "IIS", "DHCP", "FTP", "NFS (Windows / Ubuntu)"]
    },
    {
      id: "herramientas",
      title: "Herramientas y Diseño",
      icon: "wrench",
      description: "Entornos de desarrollo, virtualización, modelado asistido y ofimática.",
      items: ["Visual Studio", "Visual Studio Code", "VirtualBox", "AutoCAD 3D", "Microsoft Office (Word, Excel, PowerPoint)"]
    }
  ],

  languages: [
    { name: "Español", note: "Nativo" },
    { name: "Inglés", note: "Intermedio" }
  ],

  projects: [
    {
      id: "peoplelink",
      title: "PeopleLink — Gestor Web de Empleados y Nóminas",
      category: "web",
      categoryLabel: "Desarrollo Web & BD",
      period: "2024 – 2025",
      status: "Proyecto académico finalizado",
      shortDesc: "Aplicación web administrativa para centralizar el control de personal, permisos y cálculo de nóminas quincenales.",
      description:
        "Sistema web administrativo desarrollado para centralizar el control de personal, catálogo de empleados, gestión de permisos y cálculo de nóminas quincenales con acceso autenticado.",
      objective:
        "Agilizar el registro administrativo de personal y la consulta de periodos de nómina mediante una interfaz clara conectada a base de datos relacional.",
      features: [
        "Inicio de sesión seguro con control de acceso.",
        "Catálogo completo de empleados y gestión de permisos.",
        "Módulo de cálculo y consulta de periodos de nóminas quincenales.",
        "Panel de control responsivo basado en AdminLTE."
      ],
      role: "Desarrollador Web y Base de Datos: diseño del esquema relacional en MySQL, programación del backend en PHP e integración con la interfaz AdminLTE.",
      results: "Integración funcional entre frontend y base de datos relacional en entorno local, agilizando el registro y la consulta de nóminas.",
      technologies: ["PHP", "MySQL", "AdminLTE", "JavaScript", "HTML5", "CSS3"],
      imageType: "real",
      images: [
        { src: "assets/img/peoplelink-nominas.png", caption: "Dashboard y módulo de gestión de nóminas quincenales en PeopleLink." },
        { src: "assets/img/peoplelink-login.png", caption: "Pantalla de inicio de sesión segura de PeopleLink." }
      ]
    },
    {
      id: "windows-server-ad",
      title: "Infraestructura Windows Server, Active Directory y Servicios",
      category: "infraestructura",
      categoryLabel: "Servidores & Redes",
      period: "2026",
      status: "Proyecto académico documentado",
      shortDesc: "Implementación en VirtualBox de controlador de dominio principal y de respaldo con AD DS, DNS, GPO, CA/HTTPS, IIS, DHCP y FTP.",
      description:
        "Arquitectura virtualizada de red empresarial en Windows Server 2022 para centralizar identidades, replicar el dominio entre dos controladores y habilitar servicios de red y transferencia segura.",
      objective:
        "Simular una red corporativa centralizada y tolerante a fallos con autenticación de dominio, políticas de seguridad y servicios web/archivos controlados.",
      features: [
        "Controlador de dominio principal y servidor adicional de respaldo en VirtualBox.",
        "Active Directory (AD DS), DNS y replicación de usuarios en tiempo real.",
        "Directivas de grupo (GPO) y entidad certificadora local (CA) para protocolo HTTPS.",
        "Sitio FTP en IIS con autenticación básica, grupo de seguridad y permisos NTFS personalizados."
      ],
      role: "Administrador de Servidores (Proyecto Académico): instalación de roles, promoción de controladores, configuración de red, reglas de firewall y pruebas de replicación y permisos.",
      results: "Replicación automática validada entre servidores y control efectivo de acceso y permisos NTFS desde clientes Windows 10.",
      technologies: ["Windows Server 2022", "VirtualBox", "Active Directory", "DNS", "GPO", "CA / HTTPS", "IIS", "FTP", "DHCP"],
      imageType: "real",
      images: [
        { src: "assets/img/virtualbox-maquinas-windows-server.png", caption: "Máquinas virtuales del laboratorio en VirtualBox: Windows Server 2022, Windows 10 y Ubuntu Server." },
        { src: "assets/img/ca-https-web-servidores.png", caption: "Sitio web accedido por HTTPS con el certificado emitido por la entidad certificadora local (servidores-FERNANDO-CA)." },
        { src: "assets/img/ca-certificado-servidores.png", caption: "Información del certificado de la CA local, válido del 12/11/2026 al 12/11/2031." }
      ]
    },
    {
      id: "maquinaria-3d-ar",
      title: "Visualizador 3D de Maquinaria Industrial en Realidad Aumentada",
      category: "hardware",
      categoryLabel: "Diseño 3D & AR",
      period: "Junio 2022",
      status: "1.º Lugar — Feria de Mecatrónica",
      shortDesc: "Proyección tridimensional de maquinaria industrial mediante la cámara de un teléfono móvil con modelos realizados en AutoCAD 3D.",
      description:
        "Proyecto de egreso de la especialidad en Mecatrónica enfocado en proyectar modelos 3D de maquinaria industrial en realidad aumentada al enfocar imágenes de referencia con la cámara de un celular.",
      objective:
        "Facilitar la visualización interactiva de maquinaria industrial en tres dimensiones mediante dispositivos móviles.",
      features: [
        "Modelado tridimensional detallado de piezas y maquinaria industrial en AutoCAD 3D.",
        "Reconocimiento óptico mediante cámara móvil para proyección en realidad aumentada."
      ],
      role: "Coordinador de Equipo y Modelador 3D dentro de un equipo de 5 integrantes; elaboración de diseños mecánicos en AutoCAD 3D y apoyo en pruebas iterativas.",
      results: "Obtención del 1.º Lugar en la 1.ª Edición de la Feria de Mecatrónica del CECyTE Plantel Irapuato (junio 2022).",
      technologies: ["AutoCAD 3D", "Realidad Aumentada", "Trabajo en equipo"],
      imageType: "real",
      images: [
        { src: "assets/img/reconocimiento-feria-mecatronica.jpg", caption: "Reconocimiento oficial de 1.º Lugar en la 1.ª Edición de la Feria de Mecatrónica (junio 2022)." },
        { src: "assets/img/diploma-mecatronica.jpg", caption: "Diploma de egreso de la especialidad en Mecatrónica (2019–2022)." }
      ]
    },
    {
      id: "python-serial-hardware",
      title: "Control de Hardware por Puerto Serial con Python y Tkinter",
      category: "python",
      categoryLabel: "Python & Electrónica",
      period: "2024 – 2025",
      status: "Práctica académica funcional",
      shortDesc: "Aplicación de escritorio en Python (Tkinter) para controlar señales DTR/RTS y actuadores LED en protoboard vía puerto COM.",
      description:
        "Software de escritorio desarrollado en Python con interfaz gráfica en Tkinter para enviar señales de control a través del puerto serial USB (COM5) hacia un circuito montado en protoboard.",
      objective:
        "Comunicar una aplicación de software en computadora con electrónica física mediante señales DTR y RTS.",
      features: [
        "Interfaz gráfica con botones independientes para encendido y apagado de señales DTR y RTS.",
        "Comunicación serial directa en puerto COM con respuesta física inmediata en LEDs y protoboard.",
        "Complementado con prácticas de microcontroladores, displays de 7 segmentos y sensores LDR."
      ],
      role: "Programación de la interfaz en Python/Tkinter y armado del circuito físico en protoboard.",
      results: "Control en tiempo real comprobado entre la interfaz de escritorio y el hardware conectado.",
      technologies: ["Python", "Tkinter", "Comunicación Serial", "Electrónica", "Protoboard"],
      imageType: "real",
      images: [
        { src: "assets/img/python-serial-com5.jpg", caption: "Interfaz gráfica en Python (Tkinter) controlando señales DTR/RTS por puerto COM5." },
        { src: "assets/img/circuito-microcontrolador.jpg", caption: "Circuito con microcontrolador y oscilador de cuarzo en protoboard." },
        { src: "assets/img/circuito-7segmentos.jpg", caption: "Práctica de lógica digital con compuertas y display de 7 segmentos." }
      ]
    },
    {
      id: "integracion-ssis",
      title: "Integración y Migración de Datos con SSIS",
      category: "datos",
      categoryLabel: "Bases de Datos & ETL",
      period: "2024 – 2026",
      status: "Proyecto académico documentado",
      shortDesc: "Flujos ETL con SQL Server Integration Services para extraer, transformar y migrar datos entre SQL Server, MySQL y Excel.",
      description:
        "Implementación de paquetes de integración de datos (ETL) mediante SQL Server Integration Services (SSIS) para automatizar la transferencia y homologación de registros entre distintos orígenes de datos.",
      objective:
        "Garantizar la consistencia, limpieza y migración automatizada de información entre bases de datos heterogéneas y hojas de cálculo.",
      features: [
        "Extracción desde hojas de Excel y bases MySQL/SQL Server.",
        "Transformación y mapeo de tipos de datos para mantener integridad referencial.",
        "Carga automatizada hacia tablas destino sin pérdida de registros."
      ],
      role: "Diseño y ejecución de flujos de datos ETL en Visual Studio / SSIS y validación de consultas SQL.",
      results: "Migración limpia y verificable entre SQL Server, MySQL y Excel.",
      technologies: ["SSIS (ETL)", "SQL Server", "MySQL", "Excel", "Visual Studio"],
      imageType: "real",
      images: [
        { src: "assets/img/ssis-flujo-ejecutado.png", caption: "Data Flow en SSIS ejecutado con éxito: OLE DB Source, Data Conversion y Excel Destination (108 filas)." },
        { src: "assets/img/ssis-consulta-parametrizada.png", caption: "OLE DB Source con consulta T-SQL parametrizada: suma de Total_Venta por sucursal y día." },
        { src: "assets/img/ssis-mapeo-excel.png", caption: "Mapeo de las columnas convertidas hacia el Excel Destination." },
        { src: "assets/img/ssis-dtexec-excel-resultado.png", caption: "Excel generado tras ejecutar el paquete con dtexec para una sucursal (Sucursal, Fecha, Total_Venta)." },
        { src: "assets/img/vbnet-app-generar-excel.png", caption: "Aplicación en VB.NET Windows Forms que ejecuta el paquete y confirma el resultado (código 0)." },
        { src: "assets/img/vbnet-codigo-dtexec.png", caption: "Código VB.NET que arma el comando dtexec con el parámetro de la sucursal elegida." }
      ]
    },
    {
      id: "redes-packet-tracer-nfs",
      title: "Topologías de Red en Packet Tracer e Interoperabilidad NFS",
      category: "infraestructura",
      categoryLabel: "Redes & Linux/Windows",
      period: "2024 – 2026",
      status: "Prácticas académicas documentadas",
      shortDesc: "Diseño de subredes IPv4/IPv6 en Cisco Packet Tracer y compartición de archivos vía NFS entre Windows Server y Ubuntu Server.",
      description:
        "Conjunto de prácticas de redes e infraestructura enfocadas en el diseño lógico de topologías, enrutamiento y comunicación multiplataforma entre servidores Linux y Windows.",
      objective:
        "Validar la conectividad entre subredes y la compartición de recursos de red entre distintos sistemas operativos.",
      features: [
        "Simulación de redes con routers, switches y direccionamiento IPv4/IPv6 en Cisco Packet Tracer.",
        "Configuración de servicio NFS para compartir directorios entre Ubuntu Server y Windows.",
        "Pruebas de conectividad bidireccional y reglas de firewall."
      ],
      role: "Diseño de topologías en Packet Tracer, configuración de máquinas virtuales en VirtualBox y pruebas de montaje NFS.",
      results: "Conectividad verificada entre nodos de red y acceso compartido funcional entre Windows y Ubuntu.",
      technologies: ["Cisco Packet Tracer", "Ubuntu Server", "Windows Server", "NFS", "VirtualBox", "IPv4 / IPv6"],
      imageType: "real",
      images: [
        { src: "assets/img/packet-tracer-topologia-ipv6.png", caption: "Topología en Cisco Packet Tracer: 4 routers 2811, 4 switches 2960 y subredes IPv6 por segmento." }
      ]
    },
    {
      id: "crud-cifrado-cesar",
      title: "Aplicaciones CRUD y Algoritmo de Cifrado César",
      category: "python",
      categoryLabel: "Programación & Seguridad",
      period: "2024 – 2025",
      status: "Prácticas académicas finalizadas",
      shortDesc: "Implementación de operaciones CRUD con bases de datos relacionales y programa de cifrado y descifrado clásico por desplazamiento.",
      description:
        "Desarrollo de ejercicios y aplicaciones académicas centradas en la persistencia de datos (Crear, Leer, Actualizar y Eliminar) y fundamentos de criptografía clásica mediante el algoritmo de Cifrado César.",
      objective:
        "Aplicar lógica de programación, manejo estructurado de cadenas y conexión segura a bases de datos relacionales.",
      features: [
        "Operaciones CRUD completas sobre registros almacenados en MySQL / SQL Server.",
        "Algoritmo de Cifrado César configurable por desplazamiento para cifrar y descifrar mensajes.",
        "Validación básica de entradas de usuario."
      ],
      role: "Desarrollo completo de la lógica en Python/C#/PHP y pruebas de validación.",
      results: "Comprensión práctica de persistencia de datos y principios básicos de confidencialidad de la información.",
      technologies: ["Python", "C#", "PHP", "MySQL", "SQL Server"],
      imageType: "illustration",
      illustrationKey: "crud-cesar"
    }
  ],

  timeline: [
    {
      year: "2004",
      title: "Nacimiento en Irapuato, Guanajuato",
      category: "Personal",
      description: "Inicio de mi historia personal en Irapuato, creciendo en un entorno familiar basado en el respeto, la responsabilidad y el apoyo mutuo."
    },
    {
      year: "2009 – 2016",
      title: "Infancia, deporte y valores",
      category: "Personal",
      description: "Años de convivencia y tardes de fútbol con amigos, etapa que fortaleció el compañerismo, la disciplina y el trabajo en equipo."
    },
    {
      year: "2010 – 2019",
      title: "Educación Primaria y Secundaria",
      category: "Académico",
      description: "Formación básica en Irapuato, consolidando hábitos de estudio, responsabilidad escolar y afinidad por la tecnología y el inglés."
    },
    {
      year: "2019 – 2022",
      title: "Técnico en Mecatrónica — CECyTE Plantel Irapuato",
      category: "Académico",
      description: "Formación media superior técnica en electrónica, sistemas y dibujo asistido por computadora (AutoCAD)."
    },
    {
      year: "Junio 2022",
      title: "1.º Lugar — 1.ª Edición de la Feria de Mecatrónica",
      category: "Reconocimiento",
      description: "Coordinador de un equipo de 5 integrantes y modelador 3D en AutoCAD para el proyecto de proyección de maquinaria industrial en realidad aumentada."
    },
    {
      year: "2023 – 2027 (en curso)",
      title: "Ingeniería en Informática — ITESI",
      category: "Académico",
      description: "Actualmente cursando el 7.º semestre en el Instituto Tecnológico Superior de Irapuato, con graduación esperada en agosto de 2027."
    },
    {
      year: "2024 – 2025",
      title: "Desarrollo de Software, Bases de Datos y Electrónica",
      category: "Proyectos",
      description: "Desarrollo del sistema web PeopleLink (PHP/MySQL/AdminLTE), aplicaciones CRUD, Cifrado César, control serial con Python y paquetes ETL en SSIS."
    },
    {
      year: "2026",
      title: "Infraestructura de Servidores, Redes y Certificaciones Google",
      category: "Especialización",
      description: "Configuración de Windows Server 2022 (AD DS, DNS, GPO, CA/HTTPS, IIS, DHCP, FTP), NFS entre Windows y Ubuntu, y certificaciones de Google."
    }
  ]
};

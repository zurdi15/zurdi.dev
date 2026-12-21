export default () => ({
  "all-rights-reserved": "Todos los derechos reservados",
  copied: "Copiado al portapapeles",
  settings: {
    title: "Configuración",
    language: "Idioma",
  },
  introduction: {
    title: "Introducción",
    "cloudops-by-profession": "{cloudops} por profesión",
    "fullstack-by-passion": "{fullstack} por pasión",
    quote:
      "Caminar sobre el agua y desarrollar software a partir de una especificación son fáciles si ambos están congelados",
    "years-of-experience": "Años de experiencia",
  },
  about: {
    title: "Acerca de",
    automating: "Automatizado",
    "automating-purpose": "con propósito",
    scaling: "escalado",
    "scaling-precision": "con precisión",
    driven: "guiado",
    "driven-design": "por el diseño",
    quote1:
      "Soy ingeniero {cloudops} y llegué a la nube desde los datos y el MLOps. Construyo plataformas íntegramente como código, con {terraform} y {gitops}, y disfruto cuando una decisión de diseño se nota en la factura",
    quote2:
      "Lo último: una plataforma AWS {multiaccount} de cinco clústeres EKS para dos productos, y un sistema {agentic} de triaje de incidencias que cruza alertas, código e infraestructura y propone el arreglo directamente en {teams}",
    quote3:
      "En mi tiempo libre soy desarrollador {fullstack}: fundé {rommapp} y construyo todo un {ecosystem} de apps autoalojadas que corren en mi propio homelab con {k3s}",
    multiaccount: "multi-cuenta",
    agentic: "agéntico",
    ecosystem: "ecosistema",
  },
  resume: {
    title: "Currículum",
    education: "Formación",
    experience: "Experiencia",
    present: "Actualidad",
    kinds: {
      consultancy: "Consultora",
      product: "Empresa de producto",
    },
    degree: "Grado en Ingeniería Informática",
    university: "Universidad de Alcalá de Henares, Madrid",
  },
  portfolio: {
    title: "Portfolio",
    "personal-projects": "{projects} {personal}",
    personal: "Personales",
    projects: "Proyectos",
    romm: {
      description1:
        "{romm} (abreviatura de Rom Manager) es un gestor de bibliotecas de juegos autoalojado enfocado en el retro gaming. Administra, organiza y juega todos tus juegos desde un navegador web. Está desarrollado con {vue} sobre {customui}, {python}, y se distribuye como una {dockerimage}",
      customui: "una librería de UI propia",
      description2:
        "Además del desarrollo de tanto del back como del front, también he diseñado y mantenido toda la infraestructura de distribución: desde la creación de la imagen de docker, hasta el desarrollo de pipelines de integración y despliegue continuo {cicd} mediante {ghactions}, asegurando lanzamientos consistentes, versionados y listos para producción",
      description3:
        "Con más de {stars} estrellas en {github}, más de {downloads} pulls en {dockerhub}, y una comunidad de más de {users} miembros en {discord}, RomM es la opción número uno entre quienes prefieren soluciones autoalojadas",
      dockerimage: "imagen de Docker",
    },
    homelab: {
      title: "Servidor on-premise",
      description1:
        "Una plataforma personal sobre un clúster {k3s} de un solo nodo, donde cada workload se despliega a través de {argocd}. La configuración de los servidores se gestiona con {ansible}",
      description2:
        "{infrastructure}: red doméstica avanzada con un mini PC como servidor central, algunas Raspberry Pis como dispositivos independientes y gateways, un NAS principal y un NAS secundario como nodo de backup onsite",
      infrastructure: "Infraestructura",
      description3:
        "{delivery}: cada workload declarado como manifiestos en un repositorio Git, con Argo CD reconciliando el clúster contra él para el control de versiones y las actualizaciones automatizadas de servicios",
      delivery: "Despliegue",
      description4:
        "{networksecurity}: configuración de la red en malla y VPN con Tailscale, reglas de firewall con UFW, DNS local con Pi-hole + Tailscale, gestión de tráfico con nginx como proxy inverso y SSL a través de Let's Encrypt",
      networksecurity: "Red y seguridad",
      description5:
        "{nas}: almacenamiento centralizado con compartición de volúmenes a través de NFS/SMB, persistencia de datos para servicios y copias de seguridad automatizadas",
    },
    zurdi: {
      description1:
        "{zurdi} es mi portafolio personal, diseñado y desarrollado desde cero para reflejar tanto mis habilidades técnicas como mi sensibilidad por el diseño. Desarrollado con {vue}, {nuxt} y {vuetify}, combina una interfaz limpia y responsiva con animaciones sutiles y un enfoque en el rendimiento y la accesibilidad",
      description2:
        "Cada sección está cuidadosamente elaborada para demostrar mi experiencia {fullstack} y mi atención al detalle en la experiencia de usuario",
    },
  },
  ecosystem: {
    title: "Ecosistema",
    "my-ecosystem": "Mi {ecosystem}",
    ecosystem: "ecosistema",
    intro:
      "Una suite de apps autoalojadas que diseño, desarrollo y opero en mi propio homelab. Cada una conserva su propia identidad, pero todas se apoyan en los mismos cimientos: una {ui} para todas las interfaces, un {sso} delante de todas ellas, {notifications} que llegan a mi móvil y un flujo {gitops} que despliega cada versión",
    ui: "librería de UI",
    sso: "inicio de sesión único",
    notifications: "avisos a través de Bifrost",
    "fork-of": "Fork de {upstream}",
    previous: "Captura anterior",
    next: "Captura siguiente",
    groups: {
      apps: "Apps",
      foundations: "Cimientos",
    },
    apps: {
      bifrost:
        "El puente a mi homelab: nodos en directo, servicios de Docker y Kubernetes, despliegues directamente desde Git y una bandeja para todos los avisos, con app nativa para Android.",
      norna:
        "Tareas y proyectos pensados primero para el móvil: vistas de lista, tablero, tabla y cronograma, un alta rápida que entiende lenguaje natural y un endpoint MCP para asistentes de IA.",
      turtletrips:
        "Planificación de viajes para toda la familia: itinerario, reservas, gastos multidivisa repartidos al estilo Splitwise y listas de equipaje.",
      berserk:
        "Registro de entrenamientos: planifica sesiones en un calendario, apunta las series en directo con una runa para cada grupo muscular y mira cómo crecen tus récords.",
      muninn:
        "Una memoria personal: festivos y puentes con seis meses de antelación, pendientes e ideas, y un aviso antes de que sea tarde.",
      reorganizer:
        "Fotos y vídeos del móvil a mi propia estructura de carpetas: subidas de varios gigas que se reanudan, reglas de clasificación y siempre un ensayo antes de mover nada.",
      audhumla:
        "La librería de UI de la que salen todas las apps: un contrato de tokens, un set de componentes y un tema por app, con tests de contraste para cada tema.",
      syn: "La puerta de inicio de sesión único delante de todas las apps: Authelia con un portal propio, dibujado con el mismo lenguaje visual que el resto.",
    },
  },
  skills: {
    title: "Skills",
    "tech-stack": "{stack} {tech}",
    tech: "Tecnológico",
    stack: "Stack",
    groups: {
      cloud: "Cloud e Infraestructura como Código",
      kubernetes: "Kubernetes y Contenedores",
      cicd: "Despliegue y Automatización",
      observability: "Observabilidad y Datos",
      dev: "Desarrollo",
    },
  },
});

export default () => ({
  "all-rights-reserved": "All rights reserved",
  copied: "Copied to clipboard",
  settings: {
    title: "Settings",
    language: "Language",
  },
  introduction: {
    title: "Introduction",
    "cloudops-by-profession": "{cloudops} by profession",
    "fullstack-by-passion": "{fullstack} by passion",
    quote:
      "Walking on water and developing software from a specification are easy if both are frozen",
    "years-of-experience": "Years of experience",
  },
  about: {
    title: "About",
    automating: "Automating",
    "automating-purpose": "with purpose",
    scaling: "scaling",
    "scaling-precision": "with precision",
    driven: "driven",
    "driven-design": "by design",
    quote1:
      "I'm a {cloudops} engineer who came to the cloud from data and MLOps. I build platforms entirely as code, with {terraform} and {gitops}, and I like it when a design decision shows up in the bill",
    quote2:
      "Most recently: a {multiaccount} AWS platform of five EKS clusters serving two products, and an {agentic} incident-triage system that reads alerts, code and infrastructure and proposes the fix straight in {teams}",
    quote3:
      "On my own time I'm a {fullstack} developer: I founded {rommapp}, and I build a whole {ecosystem} of self-hosted apps that run on my own {k3s} homelab",
    multiaccount: "multi-account",
    agentic: "agentic",
    ecosystem: "ecosystem",
  },
  resume: {
    title: "Resume",
    education: "Education",
    experience: "Experience",
    present: "Present",
    kinds: {
      consultancy: "Consultancy",
      product: "Product company",
    },
    degree: "Bachelor's Degree in Computer Engineering",
    university: "University of Alcalá de Henares, Madrid",
  },
  portfolio: {
    title: "Portfolio",
    "personal-projects": "{personal} {projects}",
    personal: "Personal",
    projects: "Projects",
    romm: {
      description1:
        "{romm} (short for Rom Manager) is a self-hosted game library manager focused on retro gaming. It manages, organizes, and lets you play all your games from a web browser. It is developed with {vue} on top of {customui}, {python}, and distributed as a {dockerimage}",
      customui: "a custom UI library",
      description2:
        "In addition to developing both the backend and frontend, I also designed and maintained the entire distribution infrastructure: from creating the Docker image to building continuous integration and deployment {cicd} pipelines using {ghactions}, ensuring consistent, versioned, and production-ready releases",
      description3:
        "With over {stars} stars on {github}, more than {downloads} pulls on {dockerhub}, and a community of over {users} members on {discord}, RomM is the number one choice for those who prefer self-hosted solutions",
      dockerimage: "Docker image",
    },
    homelab: {
      title: "Self-hosted homeserver",
      description1:
        "A personal platform running on a single-node {k3s} cluster, with every workload delivered through {argocd}. Servers setup is managed with {ansible}",
      description2:
        "{infrastructure}: advanced home network with a mini PC as central server, some Raspberry Pis as standalone devices and gateways, one main NAS and a secondary NAS as an onsite backup node",
      infrastructure: "Infrastructure",
      description3:
        "{delivery}: every workload declared as manifests in a Git repository, with Argo CD reconciling the cluster against it for version control and automated service updates",
      delivery: "Delivery",
      description4:
        "{networksecurity}: network mesh and VPN configuration with Tailscale, firewall rules with UFW, local DNS with Pi-hole + Tailscale, traffic management with nginx as reverse proxy and SSL via Let's Encrypt",
      networksecurity: "Network and security",
      description5:
        "{nas}: centralized storage with volume sharing via NFS/SMB, data persistence for services and automated backups",
    },
    zurdi: {
      description1:
        "{zurdi} is my personal portfolio, designed and developed from scratch to reflect both my technical skills and design sensibility. Built using {vue}, {nuxt}, and {vuetify}, it combines a clean, responsive interface with subtle animations and a focus on performance and accessibility",
      description2:
        "Every section is handcrafted to demonstrate my {fullstack} expertise and attention to detail in user experience",
    },
  },
  ecosystem: {
    title: "Ecosystem",
    "my-ecosystem": "My {ecosystem}",
    ecosystem: "ecosystem",
    intro:
      "A suite of self-hosted apps I design, build and run on my own homelab. Each one keeps its own identity, but they all stand on the same foundations: one {ui} for every interface, one {sso} in front of all of them, {notifications} that reach my phone, and a {gitops} pipeline that ships every release",
    ui: "UI library",
    sso: "single sign-on",
    notifications: "notifications through Bifrost",
    "fork-of": "Fork of {upstream}",
    previous: "Previous screenshot",
    next: "Next screenshot",
    groups: {
      apps: "Apps",
      foundations: "Foundations",
    },
    apps: {
      bifrost:
        "The bridge to my homelab: live nodes, Docker and Kubernetes services, deploys straight from Git and one inbox for every notification, with a native Android app.",
      norna:
        "Tasks and projects, built phone first: list, board, table and timeline views, a quick add that understands plain language, and an MCP endpoint for AI assistants.",
      turtletrips:
        "Trip planning for the whole family: itinerary, bookings, multi-currency expenses split Splitwise-style, and packing lists.",
      berserk:
        "A workout tracker: plan sessions on a calendar, log sets live with a rune for every muscle group, and watch personal records build up.",
      muninn:
        "A personal memory: holidays and long weekends six months ahead, pending things and ideas, and a reminder before it is too late.",
      reorganizer:
        "Photos and videos from the phone into my own folder structure: resumable multi-gigabyte uploads, classification rules and always a dry run first.",
      audhumla:
        "The UI library every app is carved from: one token contract, one component set and a theme per app, with contrast tests for every theme.",
      syn: "The single sign-on door in front of every app: Authelia with its own portal, drawn in the same visual language as the rest.",
    },
  },
  skills: {
    title: "Skills",
    "tech-stack": "{tech} {stack}",
    tech: "Tech",
    stack: "Stack",
    groups: {
      cloud: "Cloud & Infrastructure as Code",
      kubernetes: "Kubernetes & Containers",
      cicd: "Delivery & Automation",
      observability: "Observability & Data",
      dev: "Development",
    },
  },
});

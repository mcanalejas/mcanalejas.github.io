export type Language = 'es' | 'en';

export interface ExperienceItem {
  company: string;
  client?: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
  current?: boolean;
}

export interface ExpertiseItem {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
  icon: 'network' | 'terminal' | 'cloud' | 'sparkles';
}

export interface ProjectItem {
  title: string;
  badge: string;
  description: string;
  tags: string[];
  href?: string;
  linkLabel?: string;
}

export interface SystemTab {
  id: 'k8s' | 'python' | 'telecom';
  label: string;
  title: string;
  status: string;
  lines: { key: string; value: string; accent?: 'sky' | 'emerald' | 'amber' }[];
  footerNote: string;
}

export interface ProfileContent {
  nav: {
    expertise: string;
    experience: string;
    stack: string;
    projects: string;
    contact: string;
  };
  hero: {
    status: string;
    eyebrow: string;
    headline: string;
    subheadline: string;
    summary: string;
    ctaLinkedIn: string;
    ctaGitHub: string;
    ctaCopyEmail: string;
    ctaCopied: string;
    metrics: { label: string; value: string }[];
    systemTabs: SystemTab[];
  };
  expertise: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ExpertiseItem[];
  };
  experience: {
    eyebrow: string;
    title: string;
    subtitle: string;
    currentLabel: string;
    items: ExperienceItem[];
  };
  stack: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: { name: string; items: string[] }[];
    certification: {
      eyebrow: string;
      name: string;
      issuer: string;
      issued: string;
      cta: string;
    };
    education: {
      title: string;
      items: { degree: string; school: string; period: string }[];
    };
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: ProjectItem[];
  };
  footer: {
    eyebrow: string;
    title: string;
    subtitle: string;
    copyEmail: string;
    copied: string;
    tagline: string;
  };
}

export const LINKS = {
  email: 'miguelcana99@gmail.com',
  github: 'https://github.com/mcanalejas',
  linkedin: 'https://www.linkedin.com/in/miguel-canalejas/',
  credlyAz900:
    'https://www.credly.com/badges/632e4421-cb4f-40df-a439-6d159b1124f8/linked_in_profile',
  tfgRepo: 'https://github.com/mcanalejas/tfg-webapp-js',
  lurklootPr: 'https://github.com/jamezrin/lurkloot/pull/1303',
};

export const PROFILE_CONTENT: Record<Language, ProfileContent> = {
  es: {
    nav: {
      expertise: 'Especialidades',
      experience: 'Experiencia',
      stack: 'Stack & Certs',
      projects: 'Proyectos',
      contact: 'Contacto',
    },
    hero: {
      status: 'Madrid, España · Remoto',
      eyebrow: 'Software Engineer · Automation, Cloud & Telecom',
      headline: 'Miguel Canalejas de la Cruz',
      subheadline: 'Automatización, Kubernetes multi-clúster e ingeniería de testing en sistemas críticos.',
      summary:
        'Más de 5 años desarrollando software en Python y Java para automatizar procesos operativos, validar redes Core 4G/5G y operar entornos cloud con Kubernetes, Helm y CI/CD, integrando asistentes de IA y flujos con subagentes en el día a día.',
      ctaLinkedIn: 'LinkedIn',
      ctaGitHub: 'GitHub',
      ctaCopyEmail: 'Copiar email',
      ctaCopied: 'Email copiado',
      metrics: [
        { value: '5+ años', label: 'Experiencia en ingeniería' },
        { value: '4G / 5G', label: 'Automatización Core Network' },
        { value: 'AZ-900', label: 'Microsoft Azure Certified' },
      ],
      systemTabs: [
        {
          id: 'k8s',
          label: 'k8s-topology',
          title: 'Entorno Multi-clúster & Geo-redundancia',
          status: 'HEALTHY · 3 CLUSTERS',
          lines: [
            { key: 'control-plane', value: 'execution-cluster (Helm + Python runners)', accent: 'sky' },
            { key: 'prod-clusters', value: 'geo-redundant active/standby topologies', accent: 'emerald' },
            { key: 'platforms', value: 'Kubernetes · Helm · AKS · OpenShift' },
            { key: 'ci/cd', value: 'Jenkins · GitHub Actions · Zero-downtime checks' },
          ],
          footerNote: 'Despliegue reproducible y pruebas en escenarios reales de alta disponibilidad.',
        },
        {
          id: 'python',
          label: 'python-ops',
          title: 'Tooling Interno & Ejecución Autónoma',
          status: 'AUTOMATED · ZERO-TOUCH',
          lines: [
            { key: 'engine', value: 'Python CLI & workflow orchestrators', accent: 'sky' },
            { key: 'runbooks', value: 'Doc-driven procedure parser → autonomous exec', accent: 'emerald' },
            { key: 'ai-workflows', value: 'AI assistants + subagents for dev & troubleshooting' },
            { key: 'impact', value: 'Reducción drástica de tareas operativas manuales' },
          ],
          footerNote: 'Conversión de documentación técnica en ejecución fiable y repetible.',
        },
        {
          id: 'telecom',
          label: 'core-4g5g',
          title: 'Validación de Core Network (Java)',
          status: 'SUITE READY · STRESS & HA',
          lines: [
            { key: 'runtime', value: 'Java test automation & simulation logic', accent: 'sky' },
            { key: 'scenarios', value: 'Stress · Fault tolerance · Live upgrades', accent: 'emerald' },
            { key: 'resilience', value: 'Failover & geo-redundancy validation' },
            { key: 'domain', value: 'Telecom Core 4G/5G · Capgemini Engineering' },
          ],
          footerNote: 'Cobertura automatizada sobre componentes críticos en condiciones de alta exigencia.',
        },
      ],
    },
    expertise: {
      eyebrow: '01 // Capacidades',
      title: 'En qué aporto valor',
      subtitle:
        'Un enfoque pragmático centrado en fiabilidad, automatización y reducir fricción operativa en sistemas complejos.',
      items: [
        {
          id: 'core-network',
          index: '01',
          icon: 'network',
          title: 'Core Network & Test Automation',
          description:
            'Desarrollo y mantenimiento de suites de pruebas en Java y lógicas de simulación para validar estrés, tolerancia a fallos, geo-redundancia y actualizaciones en caliente.',
          tags: ['Java', '4G / 5G', 'Stress Testing', 'Fault Tolerance'],
        },
        {
          id: 'python-tooling',
          index: '02',
          icon: 'terminal',
          title: 'Python Tooling & Ops Autónomas',
          description:
            'Diseño de herramientas internas en Python que automatizan procesos operativos, incluyendo intérpretes capaces de leer procedimientos técnicos y ejecutarlos de forma autónoma.',
          tags: ['Python', 'CLI Tooling', 'Automation', 'Linux'],
        },
        {
          id: 'cloud-k8s',
          index: '03',
          icon: 'cloud',
          title: 'Kubernetes Multi-clúster & CI/CD',
          description:
            'Despliegue y administración de microservicios con Helm, AKS y OpenShift en topologías distribuidas, junto con pipelines de integración y entrega continua.',
          tags: ['Kubernetes', 'Helm', 'AKS / OpenShift', 'Jenkins', 'GitHub Actions'],
        },
        {
          id: 'ai-engineering',
          index: '04',
          icon: 'sparkles',
          title: 'Ingeniería Asistida por IA',
          description:
            'Integración práctica de asistentes de IA y arquitecturas basadas en subagentes dentro del ciclo de desarrollo para acelerar entregas, troubleshooting y automatización.',
          tags: ['AI Workflows', 'Subagents', 'Copilot', 'DevEx'],
        },
      ],
    },
    experience: {
      eyebrow: '02 // Trayectoria',
      title: 'Experiencia profesional',
      subtitle: 'Evolución desde desarrollo web full-stack hasta ingeniería de automatización, cloud y telecomunicaciones.',
      currentLabel: 'Actualidad',
      items: [
        {
          company: 'Capgemini Engineering',
          role: 'Software Engineer',
          period: 'Sept. 2023 – Actualidad',
          location: 'Madrid · En remoto',
          current: true,
          highlights: [
            'Automatización de Core Network en Java: casos de prueba y simulación de estrés, tolerancia a fallos, geo-redundancia y actualizaciones en caliente.',
            'Tooling interno en Python: desarrollo de una solución capaz de interpretar procedimientos definidos en documentación técnica y ejecutarlos autónomamente.',
            'Entornos multi-clúster con Kubernetes y Helm: clúster de control para ejecución de herramientas y múltiples clústeres de producto en geo-redundancia real.',
            'Adopción diaria de asistentes de IA y flujos con subagentes para acelerar desarrollo, diagnóstico y automatización de ingeniería.',
          ],
          tags: ['Java', 'Python', 'Kubernetes', 'Helm', '4G/5G', 'AI Agents'],
        },
        {
          company: 'Innova-tsn',
          client: 'Proyecto en Telefónica',
          role: 'Consultor Junior · Software & Cloud',
          period: 'Jun. 2021 – Sept. 2023',
          location: 'Madrid',
          highlights: [
            'Desarrollo, despliegue y mantenimiento de microservicios y APIs REST en Java y Python para aplicaciones full-stack.',
            'Diseño e implementación de flujos CI/CD con Jenkins y GitHub Actions.',
            'Operación y mantenimiento de cargas de trabajo en Kubernetes sobre Azure Kubernetes Service (AKS) y OpenShift.',
          ],
          tags: ['Java', 'Python', 'REST APIs', 'Jenkins', 'GitHub Actions', 'AKS', 'OpenShift'],
        },
        {
          company: 'DPMO 4.0',
          role: 'Desarrollador Web',
          period: 'Sept. 2020 – Dic. 2020',
          location: 'Madrid',
          highlights: [
            'Desarrollo de interfaz completa en React (frontend y backend) para una solución SaaS B2B.',
            'Implementación de interfaz cliente en Android para gestión de cuentas de usuario y control de versiones con GitLab.',
          ],
          tags: ['React', 'JavaScript', 'CSS', 'Android', 'GitLab'],
        },
        {
          company: 'Cohaerentis',
          role: 'Soporte Técnico & Web',
          period: 'Mar. 2018 – Jun. 2018',
          location: 'Madrid',
          highlights: [
            'Desarrollo y mantenimiento de landing pages y sitios WordPress, administración de servidores, bases de datos MySQL y G Suite.',
          ],
          tags: ['MySQL', 'WordPress', 'Linux / Windows', 'G Suite'],
        },
      ],
    },
    stack: {
      eyebrow: '03 // Stack & Credenciales',
      title: 'Tecnologías, certificaciones y formación',
      subtitle: 'Herramientas con las que trabajo habitualmente en producción y base técnica reglada.',
      categories: [
        {
          name: 'Lenguajes',
          items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'Bash'],
        },
        {
          name: 'Cloud & Orquestación',
          items: ['Kubernetes', 'Helm', 'Docker', 'Azure (AKS)', 'OpenShift', 'Linux'],
        },
        {
          name: 'CI/CD & Testing',
          items: ['GitHub Actions', 'Jenkins', 'GitLab', 'Test Automation', 'Core 4G/5G'],
        },
        {
          name: 'Web, Datos & IA',
          items: ['React', 'Node.js', 'REST APIs', 'MySQL', 'MongoDB', 'AI Subagents'],
        },
      ],
      certification: {
        eyebrow: 'Certificación verificada',
        name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
        issuer: 'Microsoft',
        issued: 'Expedido en febrero de 2023',
        cta: 'Ver credencial en Credly',
      },
      education: {
        title: 'Formación',
        items: [
          {
            degree: 'CFGS · Desarrollo de Aplicaciones Multiplataforma (DAM)',
            school: 'IES Francisco de Goya',
            period: '2018 – 2020',
          },
          {
            degree: 'CFGM · Sistemas Microinformáticos y Redes (SMR)',
            school: 'IES Villablanca',
            period: '2016 – 2018',
          },
        ],
      },
    },
    projects: {
      eyebrow: '04 // Código & Proyectos',
      title: 'Proyectos públicos y contexto',
      subtitle:
        'Gran parte de mi trabajo actual se desarrolla en entornos enterprise privados, complementado con contribuciones puntuales y proyectos propios.',
      items: [
        {
          title: 'Contribución OSS · lurkloot',
          badge: 'Open Source · TypeScript',
          description:
            'Pull Request #1303 (fix(shared): report the next relevant reward blocker) mejorando la lógica de detección y reporte de bloqueos en una herramienta TypeScript / Docker.',
          tags: ['TypeScript', 'Docker', 'Open Source', 'PR #1303'],
          href: LINKS.lurklootPr,
          linkLabel: 'Ver Pull Request',
        },
        {
          title: 'Plataforma de Gestión de Asistencia (TFG)',
          badge: 'Nota 10 · Full-Stack',
          description:
            'Proyecto de fin de grado para la gestión de faltas de asistencia en centros educativos, diseñado para profesorado y alumnado con arquitectura React en frontend y Node.js en backend.',
          tags: ['React', 'Node.js', 'JavaScript', 'Full-Stack'],
          href: LINKS.tfgRepo,
          linkLabel: 'Ver repositorio',
        },
        {
          title: 'Ingeniería Enterprise & Telecom (Privado)',
          badge: 'Capgemini · Telefónica',
          description:
            'Tooling autónomo en Python, automatización de Core Network 4G/5G en Java y despliegues multi-clúster en Kubernetes/Helm bajo NDA. Si quieres comentar arquitectura o colaboraciones, escríbeme.',
          tags: ['Python', 'Java', 'Kubernetes', 'Helm', 'CI/CD'],
          href: LINKS.linkedin,
          linkLabel: 'Conectar en LinkedIn',
        },
      ],
    },
    footer: {
      eyebrow: '05 // Contacto',
      title: '¿Hablamos de automatización, cloud o nuevos retos?',
      subtitle:
        'Siempre abierto a conectar con otros ingenieros, compartir ideas sobre Kubernetes, Python, testing o flujos con IA.',
      copyEmail: 'Copiar email',
      copied: 'Copiado al portapapeles',
      tagline: 'Construido con React, TypeScript & GitHub Actions · This is the way.',
    },
  },
  en: {
    nav: {
      expertise: 'Expertise',
      experience: 'Experience',
      stack: 'Stack & Certs',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      status: 'Madrid, Spain · Remote',
      eyebrow: 'Software Engineer · Automation, Cloud & Telecom',
      headline: 'Miguel Canalejas de la Cruz',
      subheadline: 'Automation, multi-cluster Kubernetes, and test engineering for mission-critical systems.',
      summary:
        '5+ years building software with Python and Java to automate operational workflows, validate 4G/5G Core Networks, and run cloud workloads on Kubernetes, Helm, and CI/CD—actively integrating AI assistants and subagent workflows into daily engineering.',
      ctaLinkedIn: 'LinkedIn',
      ctaGitHub: 'GitHub',
      ctaCopyEmail: 'Copy email',
      ctaCopied: 'Email copied',
      metrics: [
        { value: '5+ years', label: 'Engineering experience' },
        { value: '4G / 5G', label: 'Core Network automation' },
        { value: 'AZ-900', label: 'Microsoft Azure Certified' },
      ],
      systemTabs: [
        {
          id: 'k8s',
          label: 'k8s-topology',
          title: 'Multi-cluster & Geo-redundancy',
          status: 'HEALTHY · 3 CLUSTERS',
          lines: [
            { key: 'control-plane', value: 'execution-cluster (Helm + Python runners)', accent: 'sky' },
            { key: 'prod-clusters', value: 'geo-redundant active/standby topologies', accent: 'emerald' },
            { key: 'platforms', value: 'Kubernetes · Helm · AKS · OpenShift' },
            { key: 'ci/cd', value: 'Jenkins · GitHub Actions · Zero-downtime checks' },
          ],
          footerNote: 'Reproducible deployments and validation across real high-availability topologies.',
        },
        {
          id: 'python',
          label: 'python-ops',
          title: 'Internal Tooling & Autonomous Execution',
          status: 'AUTOMATED · ZERO-TOUCH',
          lines: [
            { key: 'engine', value: 'Python CLI & workflow orchestrators', accent: 'sky' },
            { key: 'runbooks', value: 'Doc-driven procedure parser → autonomous exec', accent: 'emerald' },
            { key: 'ai-workflows', value: 'AI assistants + subagents for dev & troubleshooting' },
            { key: 'impact', value: 'Significant reduction in repetitive manual operations' },
          ],
          footerNote: 'Turning technical documentation into reliable, repeatable automated runs.',
        },
        {
          id: 'telecom',
          label: 'core-4g5g',
          title: 'Core Network Validation (Java)',
          status: 'SUITE READY · STRESS & HA',
          lines: [
            { key: 'runtime', value: 'Java test automation & simulation logic', accent: 'sky' },
            { key: 'scenarios', value: 'Stress · Fault tolerance · Live upgrades', accent: 'emerald' },
            { key: 'resilience', value: 'Failover & geo-redundancy validation' },
            { key: 'domain', value: 'Telecom Core 4G/5G · Capgemini Engineering' },
          ],
          footerNote: 'Automated coverage on critical network components under demanding conditions.',
        },
      ],
    },
    expertise: {
      eyebrow: '01 // Capabilities',
      title: 'Where I add value',
      subtitle:
        'A pragmatic engineering focus on reliability, automation, and removing operational friction in complex systems.',
      items: [
        {
          id: 'core-network',
          index: '01',
          icon: 'network',
          title: 'Core Network & Test Automation',
          description:
            'Building and maintaining Java test suites and simulation logic to validate stress, fault tolerance, geo-redundancy, and live upgrades.',
          tags: ['Java', '4G / 5G', 'Stress Testing', 'Fault Tolerance'],
        },
        {
          id: 'python-tooling',
          index: '02',
          icon: 'terminal',
          title: 'Python Tooling & Autonomous Ops',
          description:
            'Designing internal Python tools that automate operational procedures, including engines that parse technical documentation and execute steps autonomously.',
          tags: ['Python', 'CLI Tooling', 'Automation', 'Linux'],
        },
        {
          id: 'cloud-k8s',
          index: '03',
          icon: 'cloud',
          title: 'Multi-cluster Kubernetes & CI/CD',
          description:
            'Deploying and operating microservices across distributed Helm, AKS, and OpenShift topologies backed by Jenkins and GitHub Actions pipelines.',
          tags: ['Kubernetes', 'Helm', 'AKS / OpenShift', 'Jenkins', 'GitHub Actions'],
        },
        {
          id: 'ai-engineering',
          index: '04',
          icon: 'sparkles',
          title: 'AI-Assisted Engineering',
          description:
            'Hands-on integration of AI coding assistants and subagent architectures into the SDLC to speed up delivery, troubleshooting, and engineering automation.',
          tags: ['AI Workflows', 'Subagents', 'Copilot', 'DevEx'],
        },
      ],
    },
    experience: {
      eyebrow: '02 // Career',
      title: 'Professional experience',
      subtitle: 'Progression from full-stack web development into automation, cloud-native infrastructure, and telecom.',
      currentLabel: 'Present',
      items: [
        {
          company: 'Capgemini Engineering',
          role: 'Software Engineer',
          period: 'Sep 2023 – Present',
          location: 'Madrid · Remote',
          current: true,
          highlights: [
            'Core Network automation in Java: test suites and simulation logic for stress, fault tolerance, geo-redundancy, and live upgrades.',
            'Internal Python tooling: built an autonomous solution that interprets procedures defined in technical documentation and executes them directly on target systems.',
            'Multi-cluster Kubernetes / Helm operations: dedicated control cluster for tooling execution alongside multiple product clusters in real geo-redundancy.',
            'Daily integration of AI assistants and subagent workflows to accelerate engineering, troubleshooting, and automation.',
          ],
          tags: ['Java', 'Python', 'Kubernetes', 'Helm', '4G/5G', 'AI Agents'],
        },
        {
          company: 'Innova-tsn',
          client: 'Telefónica Project',
          role: 'Junior Consultant · Software & Cloud',
          period: 'Jun 2021 – Sep 2023',
          location: 'Madrid',
          highlights: [
            'Built, deployed, and maintained Java and Python microservices and REST APIs for full-stack applications.',
            'Designed and implemented CI/CD workflows using Jenkins and GitHub Actions.',
            'Deployed and operated Kubernetes workloads on Azure Kubernetes Service (AKS) and OpenShift.',
          ],
          tags: ['Java', 'Python', 'REST APIs', 'Jenkins', 'GitHub Actions', 'AKS', 'OpenShift'],
        },
        {
          company: 'DPMO 4.0',
          role: 'Web Developer',
          period: 'Sep 2020 – Dec 2020',
          location: 'Madrid',
          highlights: [
            'Developed a full React interface (frontend and backend) for a B2B SaaS platform.',
            'Built a custom Android client interface for user account management and managed version control with GitLab.',
          ],
          tags: ['React', 'JavaScript', 'CSS', 'Android', 'GitLab'],
        },
        {
          company: 'Cohaerentis',
          role: 'Technical Support & Web',
          period: 'Mar 2018 – Jun 2018',
          location: 'Madrid',
          highlights: [
            'Designed and maintained landing pages and WordPress sites, server maintenance, MySQL databases, and G Suite administration.',
          ],
          tags: ['MySQL', 'WordPress', 'Linux / Windows', 'G Suite'],
        },
      ],
    },
    stack: {
      eyebrow: '03 // Stack & Credentials',
      title: 'Technologies, certifications & education',
      subtitle: 'Core tools used in production environments alongside verified credentials.',
      categories: [
        {
          name: 'Languages',
          items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'Bash'],
        },
        {
          name: 'Cloud & Orchestration',
          items: ['Kubernetes', 'Helm', 'Docker', 'Azure (AKS)', 'OpenShift', 'Linux'],
        },
        {
          name: 'CI/CD & Testing',
          items: ['GitHub Actions', 'Jenkins', 'GitLab', 'Test Automation', 'Core 4G/5G'],
        },
        {
          name: 'Web, Data & AI',
          items: ['React', 'Node.js', 'REST APIs', 'MySQL', 'MongoDB', 'AI Subagents'],
        },
      ],
      certification: {
        eyebrow: 'Verified credential',
        name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
        issuer: 'Microsoft',
        issued: 'Issued February 2023',
        cta: 'View credential on Credly',
      },
      education: {
        title: 'Education',
        items: [
          {
            degree: 'Higher Technician in Multiplatform Application Development (DAM)',
            school: 'IES Francisco de Goya',
            period: '2018 – 2020',
          },
          {
            degree: 'Technician in Microcomputer Systems and Networks (SMR)',
            school: 'IES Villablanca',
            period: '2016 – 2018',
          },
        ],
      },
    },
    projects: {
      eyebrow: '04 // Code & Projects',
      title: 'Public projects & enterprise context',
      subtitle:
        'Most of my day-to-day engineering happens in private enterprise repos, complemented by open-source contributions and personal work.',
      items: [
        {
          title: 'OSS Contribution · lurkloot',
          badge: 'Open Source · TypeScript',
          description:
            'Pull Request #1303 (fix(shared): report the next relevant reward blocker), improving blocker detection and reporting in a TypeScript & Docker automation tool.',
          tags: ['TypeScript', 'Docker', 'Open Source', 'PR #1303'],
          href: LINKS.lurklootPr,
          linkLabel: 'View Pull Request',
        },
        {
          title: 'School Attendance Platform (Capstone)',
          badge: 'Grade 10/10 · Full-Stack',
          description:
            'Final degree project for managing student attendance for teachers and students, built with a React frontend and Node.js backend.',
          tags: ['React', 'Node.js', 'JavaScript', 'Full-Stack'],
          href: LINKS.tfgRepo,
          linkLabel: 'View repository',
        },
        {
          title: 'Enterprise & Telecom Engineering (Private)',
          badge: 'Capgemini · Telefónica',
          description:
            'Autonomous Python tooling, Java 4G/5G Core Network test automation, and multi-cluster Kubernetes/Helm deployments under NDA. Happy to discuss architecture on LinkedIn.',
          tags: ['Python', 'Java', 'Kubernetes', 'Helm', 'CI/CD'],
          href: LINKS.linkedin,
          linkLabel: 'Connect on LinkedIn',
        },
      ],
    },
    footer: {
      eyebrow: '05 // Contact',
      title: "Let's talk automation, cloud, or new challenges",
      subtitle:
        'Always open to connecting with fellow engineers to exchange ideas on Kubernetes, Python, test automation, or AI workflows.',
      copyEmail: 'Copy email',
      copied: 'Copied to clipboard',
      tagline: 'Built with React, TypeScript & GitHub Actions · This is the way.',
    },
  },
};

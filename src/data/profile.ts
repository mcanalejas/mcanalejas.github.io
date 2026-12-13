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

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  note?: string;
  link?: {
    label: string;
    href: string;
  };
}

export interface SystemTab {
  id: 'k8s' | 'python' | 'telecom' | 'offduty';
  label: string;
  title: string;
  status: string;
  lines: { key: string; value: string; accent?: 'sky' | 'emerald' | 'amber' }[];
  footerNote: string;
}

export interface OffDutyContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  minecraft: {
    badge: string;
    title: string;
    description: string;
    prompt: string;
    hitsLeft: (remaining: number) => string;
    mined: string;
    reset: string;
  };
  marvel: {
    badge: string;
    title: string;
    description: string;
    snapButton: string;
    snappedText: string;
    restoredText: string;
  };
  padel: {
    badge: string;
    title: string;
    description: string;
    weekdayLabel: string;
    weekendLabel: string;
    weekdayStatus: string;
    weekendStatus: string;
  };
}

export interface ProfileContent {
  nav: {
    expertise: string;
    experience: string;
    stack: string;
    offDuty: string;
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
      items: EducationItem[];
    };
  };
  offDuty: OffDutyContent;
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
};

export const PROFILE_CONTENT: Record<Language, ProfileContent> = {
  es: {
    nav: {
      expertise: 'Qué hago',
      experience: 'Experiencia',
      stack: 'Stack & Estudios',
      offDuty: 'Fuera del teclado',
      contact: 'Contacto',
    },
    hero: {
      status: 'Madrid, España · Remoto',
      eyebrow: 'Software Engineer · Automation, Cloud & Telecom',
      headline: 'Miguel Canalejas de la Cruz',
      subheadline: 'Automatización, Kubernetes multi-clúster y testing en sistemas críticos.',
      summary:
        'Llevo más de 5 años desarrollando en Python y Java, montando automatizaciones, validando redes Core 4G/5G y peleándome a gusto con Kubernetes, Helm y CI/CD. En mi día a día también integro asistentes de IA y flujos con subagentes para currar más rápido y mejor.',
      ctaLinkedIn: 'LinkedIn',
      ctaGitHub: 'GitHub',
      ctaCopyEmail: 'Copiar email',
      ctaCopied: 'Email copiado',
      metrics: [
        { value: '5+ años', label: 'Experiencia en tech' },
        { value: '4G / 5G', label: 'Core Network & Testing' },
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
            { key: 'impact', value: 'Menos tareas manuales repetitivas, más foco en ingeniería' },
          ],
          footerNote: 'Convertir documentación técnica en ejecución fiable y repetible.',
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
        {
          id: 'offduty',
          label: 'off-duty',
          title: 'Cuando cierro el portátil',
          status: 'AFK · RECHARGING',
          lines: [
            { key: 'gaming', value: 'Minecraft (redstone, survival y construir sin prisa)', accent: 'emerald' },
            { key: 'fandom', value: 'Marvel / MCU & Star Wars (equipo Mando)', accent: 'sky' },
            { key: 'sport', value: 'Pádel por Madrid para desconectar del teclado', accent: 'amber' },
            { key: 'vibe', value: 'Sin humo · Curiosidad técnica y buen rollo' },
          ],
          footerNote: 'Al final, montar pipelines de CI/CD no es tan distinto a hacer una granja de redstone.',
        },
      ],
    },
    expertise: {
      eyebrow: '01 // Qué hago',
      title: 'Mi día a día en ingeniería',
      subtitle:
        'Me muevo cómodo entre automatizar tareas pesadas, levantar entornos cloud y asegurar que lo crítico aguanta cuando toca.',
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
            'Diseño de herramientas internas en Python para automatizar procesos operativos, incluyendo soluciones capaces de interpretar documentación técnica y ejecutarla de forma autónoma.',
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
            'Uso diario de asistentes de IA y flujos basados en subagentes dentro del ciclo de desarrollo para acelerar entregas, mejorar el troubleshooting y automatizar tareas de ingeniería.',
          tags: ['AI Workflows', 'Subagents', 'Copilot', 'DevEx'],
        },
      ],
    },
    experience: {
      eyebrow: '02 // Trayectoria',
      title: 'Dónde he trabajado',
      subtitle: 'Desde mis inicios en desarrollo web hasta automatización, entornos cloud y telecomunicaciones.',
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
      eyebrow: '03 // Stack & Estudios',
      title: 'Tecnologías, certificación y formación',
      subtitle: 'Las herramientas con las que trabajo habitualmente y mi formación técnica.',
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
            note: 'TFG (Nota: 10) — Webapp de gestión de asistencia en React y Node.js',
            link: {
              label: 'Ver TFG en GitHub',
              href: LINKS.tfgRepo,
            },
          },
          {
            degree: 'CFGM · Sistemas Microinformáticos y Redes (SMR)',
            school: 'IES Villablanca',
            period: '2016 – 2018',
          },
        ],
      },
    },
    offDuty: {
      eyebrow: '04 // Fuera del teclado',
      title: 'No todo es YAML y terminales',
      subtitle:
        'Un poco de lo que me gusta cuando apago el monitor (y alguna pequeña chorradilla interactiva para que no sea todo tan serio).',
      minecraft: {
        badge: 'Gaming · Sandbox',
        title: 'Minecraft',
        description:
          'Fan de perder la noción del tiempo en survival y cacharrear con redstone. Al final, automatizar procesos en Python no es tan distinto.',
        prompt: 'Pica el bloque (3 clics)',
        hitsLeft: (remaining) =>
          remaining === 1 ? '¡1 toque más!' : `Quedan ${remaining} toques...`,
        mined: '💎 ¡Diamante encontrado! +7 XP',
        reset: 'Poner otro bloque',
      },
      marvel: {
        badge: 'Cine & Cómics',
        title: 'Marvel',
        description:
          'Muy fan del MCU y de las buenas historias de superhéroes (y sí, el avatar de GitHub delata que también cae algo de Star Wars).',
        snapButton: 'Chasquido',
        snappedText: 'Mr. Stark, I don’t feel so good...',
        restoredText: 'I can do this all day.',
      },
      padel: {
        badge: 'Deporte · Madrid',
        title: 'Pádel',
        description:
          'Mi mejor forma de desconectar después de pasar el día delante de la pantalla: pista, buen partido y unas risas con amigos.',
        weekdayLabel: 'Entre semana',
        weekendLabel: 'Modo finde',
        weekdayStatus: 'Teclado, K8s y café',
        weekendStatus: 'Pista reservada · Bandeja y víbora',
      },
    },
    footer: {
      eyebrow: '05 // Contacto',
      title: '¿Te pasas a saludar?',
      subtitle:
        'Si quieres conectar, charlar sobre Kubernetes, Python, IA o simplemente cotillear un rato, me encuentras fácil por LinkedIn o por correo.',
      copyEmail: 'Copiar email',
      copied: 'Copiado al portapapeles',
      tagline: 'Hecho con React, TypeScript y GitHub Actions · This is the way.',
    },
  },
  en: {
    nav: {
      expertise: 'What I do',
      experience: 'Experience',
      stack: 'Stack & Education',
      offDuty: 'Off the clock',
      contact: 'Contact',
    },
    hero: {
      status: 'Madrid, Spain · Remote',
      eyebrow: 'Software Engineer · Automation, Cloud & Telecom',
      headline: 'Miguel Canalejas de la Cruz',
      subheadline: 'Automation, multi-cluster Kubernetes, and test engineering for mission-critical systems.',
      summary:
        '5+ years building software with Python and Java—automating operational workflows, validating 4G/5G Core Networks, and running cloud workloads on Kubernetes, Helm, and CI/CD. I also use AI assistants and subagent workflows daily to ship faster and troubleshoot smarter.',
      ctaLinkedIn: 'LinkedIn',
      ctaGitHub: 'GitHub',
      ctaCopyEmail: 'Copy email',
      ctaCopied: 'Email copied',
      metrics: [
        { value: '5+ years', label: 'Tech experience' },
        { value: '4G / 5G', label: 'Core Network & Testing' },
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
            { key: 'impact', value: 'Less repetitive manual work, more focus on engineering' },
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
        {
          id: 'offduty',
          label: 'off-duty',
          title: 'When the laptop closes',
          status: 'AFK · RECHARGING',
          lines: [
            { key: 'gaming', value: 'Minecraft (redstone, survival & unhurried building)', accent: 'emerald' },
            { key: 'fandom', value: 'Marvel / MCU & Star Wars (Team Mando)', accent: 'sky' },
            { key: 'sport', value: 'Padel in Madrid to unplug from the screen', accent: 'amber' },
            { key: 'vibe', value: 'No fluff · Curious builder & good energy' },
          ],
          footerNote: 'Honestly, wiring CI/CD pipelines feels pretty close to building a redstone farm.',
        },
      ],
    },
    expertise: {
      eyebrow: '01 // What I do',
      title: 'Day-to-day engineering',
      subtitle:
        'Most at home automating tedious ops, running cloud-native setups, and making sure critical systems hold up under pressure.',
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
      title: 'Where I’ve worked',
      subtitle: 'From web development early on into automation, cloud infrastructure, and telecom engineering.',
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
      eyebrow: '03 // Stack & Education',
      title: 'Technologies, certification & education',
      subtitle: 'The tools I work with regularly alongside my technical background.',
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
            note: 'Capstone Project (Grade: 10/10) — Attendance web app in React & Node.js',
            link: {
              label: 'View capstone on GitHub',
              href: LINKS.tfgRepo,
            },
          },
          {
            degree: 'Technician in Microcomputer Systems and Networks (SMR)',
            school: 'IES Villablanca',
            period: '2016 – 2018',
          },
        ],
      },
    },
    offDuty: {
      eyebrow: '04 // Off the clock',
      title: 'Not everything is YAML and terminals',
      subtitle:
        'A few things I enjoy when the screen goes off—plus a couple of small interactive easter eggs just for fun.',
      minecraft: {
        badge: 'Gaming · Sandbox',
        title: 'Minecraft',
        description:
          'Big fan of losing track of time in survival worlds and tinkering with redstone. Automating workflows in Python honestly feels pretty similar.',
        prompt: 'Mine the block (3 clicks)',
        hitsLeft: (remaining) =>
          remaining === 1 ? '1 hit left!' : `${remaining} hits left...`,
        mined: '💎 Diamond found! +7 XP',
        reset: 'Place another block',
      },
      marvel: {
        badge: 'Movies & Comics',
        title: 'Marvel',
        description:
          'Long-time MCU and superhero fan (and yes, my GitHub avatar gives away a soft spot for Star Wars too).',
        snapButton: 'Snap',
        snappedText: 'Mr. Stark, I don’t feel so good...',
        restoredText: 'I can do this all day.',
      },
      padel: {
        badge: 'Sport · Madrid',
        title: 'Padel',
        description:
          'My favorite way to unplug after a full day at the keyboard: court time, a good match, and laughs with friends.',
        weekdayLabel: 'Weekdays',
        weekendLabel: 'Weekend mode',
        weekdayStatus: 'Keyboard, K8s & coffee',
        weekendStatus: 'Court booked · Ready to play',
      },
    },
    footer: {
      eyebrow: '05 // Contact',
      title: 'Feel free to say hi',
      subtitle:
        'If you stopped by to check out my background, chat about Kubernetes, Python, or AI, or just connect, you can find me on LinkedIn or drop me an email.',
      copyEmail: 'Copy email',
      copied: 'Copied to clipboard',
      tagline: 'Built with React, TypeScript & GitHub Actions · This is the way.',
    },
  },
};

export type Language = 'es' | 'en';

export interface ExperienceItem {
  company: string;
  client?: string;
  role: string;
  period: string;
  duration: string;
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

export interface ProfileSummaryItem {
  icon: 'briefcase' | 'code' | 'cloud' | 'award' | 'map' | 'globe';
  label: string;
  value: string;
}

export interface ProfileContent {
  nav: {
    expertise: string;
    experience: string;
    stack: string;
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
    summaryCardTitle: string;
    summaryItems: ProfileSummaryItem[];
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
      expertise: 'Especialidades',
      experience: 'Experiencia',
      stack: 'Stack & Estudios',
      contact: 'Contacto',
    },
    hero: {
      status: 'Madrid, España · Remoto',
      eyebrow: 'Software Engineer · Automation, Cloud & Telecom',
      headline: 'Miguel Canalejas de la Cruz',
      subheadline: 'Automatización, testing en redes Core 4G/5G y entornos Kubernetes.',
      summary:
        'Ingeniero de software con más de 5 años de experiencia desarrollando en Python y Java. Especializado en automatización de pruebas y tooling interno, operación de entornos multi-clúster con Kubernetes/Helm, pipelines CI/CD e integración práctica de herramientas de IA en el ciclo de desarrollo.',
      ctaLinkedIn: 'LinkedIn',
      ctaGitHub: 'GitHub',
      ctaCopyEmail: 'Copiar email',
      ctaCopied: 'Email copiado',
      metrics: [
        { value: '5+ años', label: 'Experiencia profesional' },
        { value: '4G / 5G', label: 'Core Network & Testing' },
        { value: 'AZ-900', label: 'Microsoft Azure Certified' },
      ],
      summaryCardTitle: 'Resumen técnico',
      summaryItems: [
        {
          icon: 'briefcase',
          label: 'Rol actual',
          value: 'Software Engineer · Capgemini Engineering (Ericsson)',
        },
        {
          icon: 'code',
          label: 'Lenguajes principales',
          value: 'Python, Java, TypeScript / JavaScript, SQL',
        },
        {
          icon: 'cloud',
          label: 'Cloud & DevOps',
          value: 'Kubernetes, Helm, Docker, AKS, OpenShift, Jenkins, GitHub Actions',
        },
        {
          icon: 'award',
          label: 'Certificación',
          value: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
        },
        {
          icon: 'map',
          label: 'Ubicación',
          value: 'Madrid, España · Modalidad remota',
        },
      ],
    },
    expertise: {
      eyebrow: '01 // Especialidades',
      title: 'Áreas de experiencia',
      subtitle:
        'Desarrollo de software orientado a automatización, validación de sistemas distribuidos e infraestructura cloud.',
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
          title: 'Python Tooling & Automatización',
          description:
            'Diseño y desarrollo de herramientas internas en Python para automatizar procesos operativos, incluyendo soluciones capaces de interpretar procedimientos técnicos y ejecutarlos de forma autónoma.',
          tags: ['Python', 'CLI Tooling', 'Automation', 'Linux'],
        },
        {
          id: 'cloud-k8s',
          index: '03',
          icon: 'cloud',
          title: 'Kubernetes Multi-clúster & CI/CD',
          description:
            'Despliegue y administración de microservicios con Helm, AKS y OpenShift en topologías distribuidas, junto con flujos de integración y entrega continua.',
          tags: ['Kubernetes', 'Helm', 'AKS / OpenShift', 'Jenkins', 'GitHub Actions'],
        },
        {
          id: 'ai-engineering',
          index: '04',
          icon: 'sparkles',
          title: 'IA aplicada al desarrollo',
          description:
            'Integración de asistentes de IA y flujos basados en subagentes en el ciclo de desarrollo para acelerar entregas, mejorar el diagnóstico técnico y automatizar tareas de ingeniería.',
          tags: ['AI Workflows', 'Subagents', 'Copilot', 'DevEx'],
        },
      ],
    },
    experience: {
      eyebrow: '02 // Trayectoria',
      title: 'Experiencia profesional',
      subtitle: 'Evolución desde desarrollo web hasta automatización, entornos cloud y telecomunicaciones.',
      currentLabel: 'Actualidad',
      items: [
        {
          company: 'Capgemini Engineering',
          client: 'Proyecto en Ericsson',
          role: 'Software Engineer',
          period: 'Sept. 2023 – Actualidad',
          duration: '3 años 4 meses',
          location: 'Madrid · En remoto',
          current: true,
          highlights: [
            'Automatización de Core Network en Java: desarrollo y mantenimiento de casos de prueba y lógica de simulación para estrés, tolerancia a fallos, geo-redundancia y actualizaciones en caliente.',
            'Tooling interno en Python: creación de una herramienta capaz de interpretar procedimientos definidos en documentación técnica y ejecutarlos de forma autónoma.',
            'Entornos multi-clúster con Kubernetes y Helm: gestión de un clúster de control para ejecución de herramientas y múltiples clústeres de producto en geo-redundancia real.',
            'Integración diaria de asistentes de IA y arquitecturas con subagentes para acelerar el desarrollo, el troubleshooting y la automatización.',
          ],
          tags: ['Java', 'Python', 'Kubernetes', 'Helm', '4G/5G', 'AI Agents'],
        },
        {
          company: 'Innova-tsn',
          client: 'Proyecto en Telefónica',
          role: 'Consultor Junior · Software & Cloud',
          period: 'Jun. 2021 – Sept. 2023',
          duration: '2 años 4 meses',
          location: 'Madrid',
          highlights: [
            'Desarrollo, despliegue y mantenimiento de microservicios y APIs REST en Java y Python para aplicaciones full-stack.',
            'Diseño e implementación de pipelines CI/CD con Jenkins y GitHub Actions.',
            'Despliegue, configuración y mantenimiento de cargas de trabajo en Kubernetes sobre Azure Kubernetes Service (AKS) y OpenShift.',
          ],
          tags: ['Java', 'Python', 'REST APIs', 'Jenkins', 'GitHub Actions', 'AKS', 'OpenShift'],
        },
        {
          company: 'DPMO 4.0',
          role: 'Desarrollador Web',
          period: 'Sept. 2020 – Dic. 2020',
          duration: '4 meses',
          location: 'Madrid',
          highlights: [
            'Desarrollo de interfaz completa en React (frontend y backend) para una solución SaaS B2B.',
            'Desarrollo de una interfaz cliente en Android para gestión de cuentas de usuario y control de versiones con GitLab.',
          ],
          tags: ['React', 'JavaScript', 'CSS', 'Android', 'GitLab'],
        },
        {
          company: 'Cohaerentis',
          role: 'Soporte Técnico & Web',
          period: 'Mar. 2018 – Jun. 2018',
          duration: '4 meses',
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
      subtitle: 'Tecnologías utilizadas en entorno profesional y formación académica.',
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
            note: 'TFG (Nota: 10) — Aplicación web de gestión de asistencia en React y Node.js',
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
    footer: {
      eyebrow: '04 // Contacto',
      title: 'Contacto',
      subtitle:
        'Puedes encontrarme en LinkedIn, GitHub o escribirme directamente por correo electrónico.',
      copyEmail: 'Copiar email',
      copied: 'Copiado al portapapeles',
      tagline: 'React · TypeScript · Tailwind CSS · GitHub Pages',
    },
  },
  en: {
    nav: {
      expertise: 'Expertise',
      experience: 'Experience',
      stack: 'Stack & Education',
      contact: 'Contact',
    },
    hero: {
      status: 'Madrid, Spain · Remote',
      eyebrow: 'Software Engineer · Automation, Cloud & Telecom',
      headline: 'Miguel Canalejas de la Cruz',
      subheadline: 'Automation, 4G/5G Core Network testing, and Kubernetes environments.',
      summary:
        'Software Engineer with 5+ years of experience building with Python and Java. Focused on test automation, internal tooling, multi-cluster Kubernetes/Helm operations, CI/CD pipelines, and practical AI integration in the software development lifecycle.',
      ctaLinkedIn: 'LinkedIn',
      ctaGitHub: 'GitHub',
      ctaCopyEmail: 'Copy email',
      ctaCopied: 'Email copied',
      metrics: [
        { value: '5+ years', label: 'Professional experience' },
        { value: '4G / 5G', label: 'Core Network & Testing' },
        { value: 'AZ-900', label: 'Microsoft Azure Certified' },
      ],
      summaryCardTitle: 'Technical summary',
      summaryItems: [
        {
          icon: 'briefcase',
          label: 'Current role',
          value: 'Software Engineer · Capgemini Engineering (Ericsson)',
        },
        {
          icon: 'code',
          label: 'Core languages',
          value: 'Python, Java, TypeScript / JavaScript, SQL',
        },
        {
          icon: 'cloud',
          label: 'Cloud & DevOps',
          value: 'Kubernetes, Helm, Docker, AKS, OpenShift, Jenkins, GitHub Actions',
        },
        {
          icon: 'award',
          label: 'Certification',
          value: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
        },
        {
          icon: 'map',
          label: 'Location',
          value: 'Madrid, Spain · Remote',
        },
      ],
    },
    expertise: {
      eyebrow: '01 // Expertise',
      title: 'Core areas',
      subtitle:
        'Software engineering focused on automation, validation of distributed systems, and cloud infrastructure.',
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
          title: 'Python Tooling & Automation',
          description:
            'Designing internal Python tools that automate operational procedures, including solutions capable of parsing technical documentation and executing steps autonomously.',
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
            'Integrating AI assistants and subagent workflows into the SDLC to accelerate delivery, improve troubleshooting, and automate engineering tasks.',
          tags: ['AI Workflows', 'Subagents', 'Copilot', 'DevEx'],
        },
      ],
    },
    experience: {
      eyebrow: '02 // Career',
      title: 'Professional experience',
      subtitle: 'Progression from web development into automation, cloud infrastructure, and telecom engineering.',
      currentLabel: 'Present',
      items: [
        {
          company: 'Capgemini Engineering',
          client: 'Ericsson Project',
          role: 'Software Engineer',
          period: 'Sep 2023 – Present',
          duration: '3 yrs 4 mos',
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
          duration: '2 yrs 4 mos',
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
          duration: '4 mos',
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
          duration: '4 mos',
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
      subtitle: 'Tools used in production environments alongside academic background.',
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
            note: 'Capstone Project (Grade: 10/10) — Attendance web application in React & Node.js',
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
    footer: {
      eyebrow: '04 // Contact',
      title: 'Contact',
      subtitle: 'You can reach me on LinkedIn, GitHub, or directly via email.',
      copyEmail: 'Copy email',
      copied: 'Copied to clipboard',
      tagline: 'React · TypeScript · Tailwind CSS · GitHub Pages',
    },
  },
};

export type Language = 'en' | 'ar';

export type ServiceId =
  | 'it-network'
  | 'managed-it'
  | 'fullstack-dev'
  | 'hardware-supply'
  | 'surveillance';

export type ManagedItCapabilityId = 'monitoring' | 'remote-support' | 'onsite-baghdad';

export interface ManagedItCapability {
  id: ManagedItCapabilityId;
  title: string;
  description: string;
}

export interface ManagedItQualifierOption {
  id: string;
  label: string;
}

export interface ServiceItem {
  id: ServiceId;
  code: string;
  title: string;
  description: string;
  imageFile: string;
  imageAlt: string;
  blueprintTag: string;
}

export interface WorkflowStep {
  number: string;
  title: string;
  summary: string;
}

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  brand: {
    nameEn: string;
    nameAr: string;
    logoAlt: string;
    logoPlaceholderTitle: string;
    logoPlaceholderSub: string;
  };
  nav: {
    home: string;
    services: string;
    managedIt: string;
    about: string;
    process: string;
    contact: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
    skipToContent: string;
  };
  hero: {
    badge: string;
    h1: string;
    companionTagline: string;
    companionLang: Language;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    trustItems: {
      location: string;
      team: string;
      precision: string;
    };
    visualLabel: string;
    visualCaption: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    inquireLink: string;
    exploreManagedItLink: string;
    items: ServiceItem[];
  };
  managedIt: {
    badge: string;
    headline: string;
    subtitle: string;
    hookTitle: string;
    hookBody: string;
    visualTag: string;
    visualAlt: string;
    capabilities: ManagedItCapability[];
    comparison: {
      eyebrow: string;
      reactiveTab: string;
      managedTab: string;
      reactiveSummary: string;
      managedSummary: string;
      reactiveSteps: string[];
      managedSteps: string[];
    };
    trustStrip: {
      text: string;
    };
    qualifier: {
      eyebrow: string;
      title: string;
      subtitle: string;
      workstationsLabel: string;
      workstationsOptions: ManagedItQualifierOption[];
      serversLabel: string;
      serversOptions: ManagedItQualifierOption[];
      sitesLabel: string;
      sitesOptions: ManagedItQualifierOption[];
      needsLabel: string;
      needsOptions: ManagedItQualifierOption[];
      continueToFormBtn: string;
      whatsappBriefBtn: string;
      noPricingNote: string;
      briefHeader: string;
      briefWorkstations: string;
      briefServers: string;
      briefSites: string;
      briefNeeds: string;
    };
    serviceDropdownLabel: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    visionLabel: string;
    visionText: string;
    missionLabel: string;
    missionItems: string[];
    blueprintNote: string;
  };
  process: {
    eyebrow: string;
    heading: string;
    steps: WorkflowStep[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    lead: string;
    infoTitle: string;
    infoSubtitle: string;
    labels: {
      location: string;
      phone: string;
      email: string;
      website: string;
    };
    values: {
      location: string;
      phone: string;
      email: string;
      website: string;
    };
    directWhatsappBtn: string;
    supportDeskTag: string;
    supportDeskAlt: string;
    submitError: string;
    formTitle: string;
    fields: {
      fullName: string;
      fullNamePlaceholder: string;
      companyName: string;
      companyNamePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      servicePillar: string;
      servicePlaceholder: string;
      details: string;
      detailsPlaceholder: string;
    };
    submitBtn: string;
    submittingBtn: string;
    complianceNote: string;
    validation: {
      fullNameRequired: string;
      companyRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailRequired: string;
      emailInvalid: string;
      serviceRequired: string;
      detailsRequired: string;
    };
    confirmation: {
      title: string;
      referenceLabel: string;
      body: string;
      whatsappBtn: string;
      newRequestBtn: string;
    };
  };
  mobileBar: {
    whatsapp: string;
    quote: string;
  };
  footer: {
    navigationTitle: string;
    contactTitle: string;
    legal: string;
    locationShort: string;
  };
}

export const VERIFIED_CONTACT = {
  whatsappNumberRaw: '9647838826820',
  whatsappBaseUrl: 'https://wa.me/9647838826820',
  phoneDisplay: '+964 783 882 6820',
  phoneHref: 'tel:+9647838826820',
  email: 'info@crowtekx.com',
  emailHref: 'mailto:info@crowtekx.com',
  websiteDisplay: 'www.crowtekx.com',
  websiteHref: 'https://www.crowtekx.com',
} as const;

export const translations: Record<Language, TranslationSchema> = {
  en: {
    meta: {
      title: "CROWTEKX | Architecting Iraq's Technical Infrastructure",
      description:
        'CROWTEKX is a premier I.T. and technology firm specializing in full-stack development and integrated network infrastructure. We provide high-performance B2B solutions designed for the Iraqi market, ensuring businesses operate with technical precision and modern efficiency.',
    },
    brand: {
      nameEn: 'CROWTEKX',
      nameAr: 'كرو تيكس لخدمات التكنولوجية العامة',
      logoAlt: 'CROWTEKX — كرو تيكس لخدمات التكنولوجية العامة',
      logoPlaceholderTitle: 'crowtekx-logo.png',
      logoPlaceholderSub: 'Brand Asset Slot (public/images/crowtekx-logo.png)',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      managedIt: 'Managed IT',
      about: 'About',
      process: 'Process',
      contact: 'Contact',
      cta: 'Request a Quote',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      skipToContent: 'Skip to main content',
    },
    hero: {
      badge: 'B2B TECHNOLOGY FIRM • IRAQ',
      h1: "Architecting Iraq's Technical Infrastructure",
      companionTagline:
        'هندسة البنية التحتية الرقمية المتخصصة والحلول التكنولوجية المتقدمة للمؤسسات والأنظمة الحيوية',
      companionLang: 'ar',
      lead: 'CROWTEKX is a premier I.T. and technology firm specializing in full-stack development and integrated network infrastructure. We provide high-performance B2B solutions designed for the Iraqi market, ensuring businesses operate with technical precision and modern efficiency.',
      primaryCta: 'Request a B2B Quote',
      secondaryCta: 'WhatsApp Us',
      trustItems: {
        location: 'Baghdad / Al-Jamiaa',
        team: 'One Accountable Team',
        precision: 'Enterprise-Grade Precision',
      },
      visualLabel: 'INFRASTRUCTURE ARCHITECTURE // BAGHDAD',
      visualCaption: 'Enterprise Server Corridor & Structured Network Backbone',
    },
    services: {
      eyebrow: 'CORE SERVICES',
      heading: 'Four Technical Pillars. One Engineering Partner.',
      subtitle:
        'Integrated B2B delivery covering network infrastructure, custom PERN stack software, enterprise hardware readiness, and commercial surveillance.',
      inquireLink: 'Request scope for this pillar',
      exploreManagedItLink: 'Explore Managed IT',
      items: [
        {
          id: 'it-network',
          code: '01',
          title: 'IT Services & Network Infrastructure',
          description:
            'Structured cabling, server deployment, diagnostics, and ongoing B2B technical support.',
          imageFile: '/images/service-network-cabling.jpg',
          imageAlt: 'Structured network cabling and enterprise server rack infrastructure',
          blueprintTag: 'NET-INFRA // STRUCTURED CABLING & SERVERS',
        },
        {
          id: 'fullstack-dev',
          code: '02',
          title: 'Full-Stack Web & App Development',
          description:
            'Custom web platforms, business applications, and PERN stack frameworks engineered to streamline workflows and scale.',
          imageFile: '/images/service-code-workstation.jpg',
          imageAlt: 'Full-stack software engineering workstation running PERN stack architecture',
          blueprintTag: 'DEV-STACK // PERN ARCHITECTURE & WEB APPS',
        },
        {
          id: 'hardware-supply',
          code: '03',
          title: 'Computer Hardware & Equipment Supply',
          description:
            'Procurement, workstation assembly, configuration, and workplace readiness for offices and teams.',
          imageFile: '/images/service-pc-assembly.jpg',
          imageAlt: 'Enterprise workstation assembly and office hardware provisioning',
          blueprintTag: 'HW-SUPPLY // WORKSTATIONS & OFFICE READINESS',
        },
        {
          id: 'surveillance',
          code: '04',
          title: 'Surveillance Systems Installation',
          description:
            'Commercial CCTV design, clean mounting, and reliable facility security coverage.',
          imageFile: '/images/service-cctv-camera.jpg',
          imageAlt: 'Commercial facility ceiling-mounted and wall-mounted CCTV surveillance system',
          blueprintTag: 'SEC-CCTV // COMMERCIAL FACILITY COVERAGE',
        },
      ],
    },
    managedIt: {
      badge: 'MANAGED IT',
      headline: 'Proactive Monitoring, Remote & On-Site IT Support',
      subtitle: 'Faster operational continuity for Iraqi organizations.',
      hookTitle: 'Why wait for a technician?',
      hookBody:
        'Fast remote troubleshooting for everyday software issues, backed by local on-site engineering in Baghdad when hardware or cabling needs attention.',
      visualTag: 'MANAGED IT // MONITORING & SUPPORT OPERATIONS',
      visualAlt: 'CROWTEKX IT monitoring and B2B technical support operations desk',
      capabilities: [
        {
          id: 'monitoring',
          title: 'Remote Monitoring & Management',
          description:
            'A reliable monitoring and management workflow designed to streamline IT administration across company workstations and servers.',
        },
        {
          id: 'remote-support',
          title: 'Secure Remote Support',
          description:
            'Controlled, secure remote connections to desktops and servers so everyday software issues are diagnosed and resolved faster.',
        },
        {
          id: 'onsite-baghdad',
          title: 'On-Site Service in Baghdad',
          description:
            'Local technicians available across Baghdad whenever physical hardware servicing, structured cabling, or infrastructure work is required.',
        },
      ],
      comparison: {
        eyebrow: 'REACTIVE IT VS. CROWTEKX MANAGED IT',
        reactiveTab: 'Reactive IT',
        managedTab: 'With CROWTEKX',
        reactiveSummary: 'Traditional break-fix support reacts only after operations stall.',
        managedSummary:
          'Structured visibility, authorized remote intervention, and local Baghdad engineering.',
        reactiveSteps: [
          'Wait for systems to fail',
          'Staff pause work',
          'Callout & traffic wait',
          'Emergency disruption',
        ],
        managedSteps: [
          'Continuous monitoring visibility',
          'Secure remote troubleshooting',
          'Faster resolution for software issues',
          'On-site dispatch when hardware/cabling needs it',
        ],
      },
      trustStrip: {
        text: 'Controlled Access. Local Accountability. Remote support sessions operate strictly under client-authorized boundaries with one accountable team based in Baghdad / Al-Jamiaa.',
      },
      qualifier: {
        eyebrow: 'LEAD QUALIFICATION',
        title: 'Request a Managed IT Quote',
        subtitle:
          'Select your environment profile to pre-fill your technical brief for our Baghdad engineering team.',
        workstationsLabel: 'Workstations / PCs Count',
        workstationsOptions: [
          { id: '1-10', label: '1–10' },
          { id: '11-25', label: '11–25' },
          { id: '26-50', label: '26–50' },
          { id: '50+', label: '50+' },
        ],
        serversLabel: 'Servers / Network Core',
        serversOptions: [
          { id: 'none', label: 'Workstations Only' },
          { id: '1-2', label: '1–2 Servers' },
          { id: '3-5', label: '3–5 Servers' },
          { id: '6+', label: '6+ Servers' },
        ],
        sitesLabel: 'Office Locations',
        sitesOptions: [
          { id: 'single-baghdad', label: 'Single Office (Baghdad)' },
          { id: 'multi-site', label: 'Multiple Offices / Branches' },
        ],
        needsLabel: 'Priority Support Scope',
        needsOptions: [
          { id: 'rmm', label: 'Remote Monitoring & Management' },
          { id: 'remote-helpdesk', label: 'Secure Remote Support' },
          { id: 'onsite-baghdad', label: 'On-Site Dispatch (Baghdad)' },
          { id: 'network-care', label: 'Server & Network Care' },
        ],
        continueToFormBtn: 'Continue to Quote Form',
        whatsappBriefBtn: 'Send Brief on WhatsApp',
        noPricingNote:
          'Tailored B2B proposals are prepared after technical review of your organization — no generic public pricing.',
        briefHeader: 'Managed IT Environment Profile:',
        briefWorkstations: 'Workstations / PCs',
        briefServers: 'Servers / Core',
        briefSites: 'Locations',
        briefNeeds: 'Priority Scope',
      },
      serviceDropdownLabel: 'Managed IT (Monitoring, Remote & On-Site Support)',
    },
    about: {
      eyebrow: 'VISION & MISSION',
      heading: 'Engineered for Operational Continuity Across Iraq',
      visionLabel: 'OUR VISION',
      visionText:
        "To be the premier architect of Iraq's technical infrastructure, empowering the next generation of enterprise growth through software and network excellence.",
      missionLabel: 'OUR MISSION',
      missionItems: [
        'Deliver comprehensive technical support and tailored IT solutions that serve as the backbone for Iraqi B2B operations.',
        'Implement advanced software and infrastructure strategies designed to streamline business workflows and maximize company performance.',
        'Integrate modern innovation and technology to make complex systems accessible and efficient for diverse enterprise environments.',
      ],
      blueprintNote: 'CROWTEKX ENGINEERING STANDARD • B2B ENTERPRISE OPERATIONS',
    },
    process: {
      eyebrow: 'ENGINEERING WORKFLOW',
      heading: 'Disciplined Delivery From Assessment to Operations',
      steps: [
        {
          number: '01',
          title: 'Discovery & Site Assessment',
          summary:
            'Technical audit of existing infrastructure, operational requirements, and facility constraints.',
        },
        {
          number: '02',
          title: 'Technical Architecture & Quote',
          summary:
            'Detailed system topology, bill of materials, and transparent B2B proposal reviewed for technical accuracy.',
        },
        {
          number: '03',
          title: 'Deployment & Configuration',
          summary:
            'Clean installation, software engineering rollout, structured testing, and team handover.',
        },
        {
          number: '04',
          title: 'Ongoing B2B Support',
          summary:
            'Proactive diagnostics, system maintenance, and accountable technical backing as your organization grows.',
        },
      ],
    },
    contact: {
      eyebrow: 'CONTACT & B2B QUOTES',
      heading: 'Initiate a Technical Scope or Proposal',
      lead: 'Share your infrastructure, software, hardware, or surveillance requirements. Our engineering team in Baghdad will review your brief and respond with a structured technical proposal.',
      infoTitle: 'Direct Corporate Channels',
      infoSubtitle: 'CROWTEKX — Baghdad Headquarters',
      labels: {
        location: 'Location',
        phone: 'Phone / WhatsApp',
        email: 'Business Email',
        website: 'Website',
      },
      values: {
        location: 'Baghdad / Al-Jamiaa, Iraq',
        phone: VERIFIED_CONTACT.phoneDisplay,
        email: VERIFIED_CONTACT.email,
        website: VERIFIED_CONTACT.websiteDisplay,
      },
      directWhatsappBtn: 'Open WhatsApp Direct',
      supportDeskTag: 'B2B-DESK // BAGHDAD OPERATIONS',
      supportDeskAlt: 'CROWTEKX B2B technical operations desk in Baghdad',
      submitError:
        'Unable to submit right now. Please try again or continue directly via WhatsApp.',
      formTitle: 'B2B Quote Request Form',
      fields: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'e.g., Tariq Al-Mansoor',
        companyName: 'Company Name',
        companyNamePlaceholder: 'e.g., Al-Rafidain Logistics Group',
        phone: 'Phone / WhatsApp',
        phonePlaceholder: '+964 7XX XXX XXXX',
        email: 'Business Email',
        emailPlaceholder: 'name@company.com',
        servicePillar: 'Service Pillar',
        servicePlaceholder: 'Select a core service pillar',
        details: 'Project Details',
        detailsPlaceholder:
          'Outline your site location, system requirements, approximate scope, or timeline...',
      },
      submitBtn: 'Send Quote Request',
      submittingBtn: 'Submitting Request...',
      complianceNote:
        'All client-facing quotes and B2B proposals are reviewed for technical accuracy before distribution.',
      validation: {
        fullNameRequired: 'Please enter your full name.',
        companyRequired: 'Please enter your company or organization name.',
        phoneRequired: 'Please provide a phone or WhatsApp number.',
        phoneInvalid: 'Please enter a valid phone number (at least 7 digits).',
        emailRequired: 'Please enter a business email address.',
        emailInvalid: 'Please enter a valid email address.',
        serviceRequired: 'Please select a service pillar.',
        detailsRequired: 'Please provide brief project details (at least 10 characters).',
      },
      confirmation: {
        title: 'Quote Request Received',
        referenceLabel: 'Reference ID',
        body: 'Thank you. Your technical inquiry has been logged for review by our engineering team in Baghdad. For faster coordination, you can continue directly on WhatsApp with your details pre-filled.',
        whatsappBtn: 'Continue on WhatsApp',
        newRequestBtn: 'Submit Another Request',
      },
    },
    mobileBar: {
      whatsapp: 'WhatsApp',
      quote: 'Request Quote',
    },
    footer: {
      navigationTitle: 'Navigation',
      contactTitle: 'Verified Contact',
      legal:
        'All software architectures and network designs are proprietary property of CROWTEKX. Authorization is required for any third-party use of our PERN stack frameworks. © CROWTEKX. All rights reserved.',
      locationShort: 'Baghdad / Al-Jamiaa',
    },
  },
  ar: {
    meta: {
      title: 'كرو تيكس (CROWTEKX) | هندسة البنية التحتية الرقمية والحلول التكنولوجية للمؤسسات',
      description:
        'كرو تيكس لخدمات التكنولوجية العامة — حلول تقنية متكاملة ومخصصة في بغداد، العراق لدعم التحول الرقمي وبناء الشبكات وتطوير البرمجيات وضمان استمرارية الأعمال بأعلى كفاءة وأمان.',
    },
    brand: {
      nameEn: 'CROWTEKX',
      nameAr: 'كرو تيكس لخدمات التكنولوجية العامة',
      logoAlt: 'CROWTEKX — كرو تيكس لخدمات التكنولوجية العامة',
      logoPlaceholderTitle: 'crowtekx-logo.png',
      logoPlaceholderSub: 'مساحة الشعار الرسمي (public/images/crowtekx-logo.png)',
    },
    nav: {
      home: 'الرئيسية',
      services: 'الخدمات',
      managedIt: 'الإدارة والدعم الفني',
      about: 'من نحن',
      process: 'آلية العمل',
      contact: 'تواصل معنا',
      cta: 'اطلب عرض سعر',
      menuOpen: 'فتح قائمة التنقل',
      menuClose: 'إغلاق قائمة التنقل',
      skipToContent: 'الانتقال إلى المحتوى الرئيسي',
    },
    hero: {
      badge: 'شركة تقنية متخصصة للمؤسسات • العراق',
      h1: 'هندسة البنية التحتية الرقمية المتخصصة والحلول التكنولوجية المتقدمة للمؤسسات والأنظمة الحيوية',
      companionTagline: "Architecting Iraq's Technical Infrastructure",
      companionLang: 'en',
      lead: 'حلول تقنية متكاملة ومخصصة لدعم التحول الرقمي وضمان استمرارية الأعمال بأعلى كفاءة وأمان.',
      primaryCta: 'اطلب عرض سعر رسمي',
      secondaryCta: 'تواصل عبر واتساب',
      trustItems: {
        location: 'بغداد / حي الجامعة',
        team: 'فريق تقني متكامل',
        precision: 'دقة ومعايير مؤسسية',
      },
      visualLabel: 'هندسة البنية التحتية // بغداد',
      visualCaption: 'غرف الخوادم المؤسسية والبنية التحتية الشبكية المنظمة',
    },
    services: {
      eyebrow: 'خدماتنا الأساسية',
      heading: 'أربع ركائز تقنية. شريك هندسي واحد.',
      subtitle:
        'تنفيذ متكامل للشركات والمؤسسات يشمل البنية التحتية للشبكات، تطوير الأنظمة البرمجية، تجهيز الحواسيب، ونصب منظومات المراقبة التجارية.',
      inquireLink: 'اطلب دراسة لهذا القطاع',
      exploreManagedItLink: 'استكشف خدمة الإدارة والدعم الفني',
      items: [
        {
          id: 'it-network',
          code: '01',
          title: 'خدمات تكنولوجيا المعلومات',
          description:
            'بناء وإدارة الشبكات والبنية التحتية وتقديم الدعم الفني المتخصص للشركات والمؤسسات.',
          imageFile: '/images/service-network-cabling.jpg',
          imageAlt: 'بناء الشبكات المنظمة وتجهيز الخوادم المؤسسية',
          blueprintTag: 'الشبكات // البنية التحتية والخوادم المؤسسية',
        },
        {
          id: 'fullstack-dev',
          code: '02',
          title: 'برمجة مواقع وتطبيقات الحاسوب',
          description:
            'تطوير أنظمة ومواقع وتطبيقات أعمال مخصصة عالية الأداء لتبسيط سير العمل.',
          imageFile: '/images/service-code-workstation.jpg',
          imageAlt: 'محطة تطوير البرمجيات المتكاملة وتطبيقات الأعمال',
          blueprintTag: 'البرمجيات // تطوير المواقع وتطبيقات الأعمال',
        },
        {
          id: 'hardware-supply',
          code: '03',
          title: 'تجهيز الأجهزة الحاسوبية وغيرها',
          description:
            'توريد وتهيئة أجهزة الحاسوب ومستلزمات العمل المكتبي والتقني.',
          imageFile: '/images/service-pc-assembly.jpg',
          imageAlt: 'تجهيز وتجميع محطات العمل الحاسوبية والمعدات المكتبية',
          blueprintTag: 'الأجهزة // تجهيز الحواسيب ومحطات العمل',
        },
        {
          id: 'surveillance',
          code: '04',
          title: 'نصب منظومات المراقبة',
          description:
            'تصميم وتركيب منظومات كاميرات المراقبة الاحترافية للشركات والمواقع التجارية.',
          imageFile: '/images/service-cctv-camera.jpg',
          imageAlt: 'تركيب منظومات كاميرات المراقبة الاحترافية للمنشآت التجارية',
          blueprintTag: 'المراقبة // منظومات الكاميرات التجارية',
        },
      ],
    },
    managedIt: {
      badge: 'MANAGED IT',
      headline: 'مراقبة استباقية ودعم فني عن بُعد وميداني',
      subtitle: 'حلول أسرع لاستمرارية أعمال مؤسستك',
      hookTitle: 'لماذا يتوقف عملك بانتظار الفني؟',
      hookBody: 'دعم سريع عن بُعد، وحضور ميداني عند الحاجة',
      visualTag: 'الإدارة والدعم الفني // عمليات المراقبة والمساندة التقنية',
      visualAlt: 'مركز المراقبة والدعم الفني المؤسسي لشركة كرو تيكس في بغداد',
      capabilities: [
        {
          id: 'monitoring',
          title: 'المراقبة والإدارة الاستباقية عن بُعد',
          description:
            'مراقبة وإدارة الأنظمة والأجهزة عن بُعد لتبسيط الإدارة التقنية واكتشاف المؤشرات مبكراً.',
        },
        {
          id: 'remote-support',
          title: 'الدعم الفني الآمن عن بُعد',
          description:
            'دعم فني آمن عن بُعد للحواسيب والسيرفرات لمعالجة الأعطال البرمجية بسرعة وكفاءة.',
        },
        {
          id: 'onsite-baghdad',
          title: 'الحضور الميداني في بغداد',
          description:
            'فريقنا الميداني في بغداد حاضر عند الحاجة لأعمال الهاردوير، الشبكات، والبنية التحتية.',
        },
      ],
      comparison: {
        eyebrow: 'الدعم التقليدي مقابل مع CROWTEKX',
        reactiveTab: 'الدعم التقليدي',
        managedTab: 'مع CROWTEKX',
        reactiveSummary: 'الأسلوب التقليدي يتدخل فقط بعد توقف الأنظمة وتعطل سير العمل.',
        managedSummary: 'رؤية استباقية، تدخل آمن عن بُعد، وفريق هندسي ميداني في بغداد عند الحاجة.',
        reactiveSteps: [
          'انتظار تعطل الأنظمة والأجهزة',
          'توقف الموظفين عن إنجاز العمل',
          'طلب الفني والانتظار بسبب التنقل والازدحام',
          'انقطاع طارئ في سير العمليات',
        ],
        managedSteps: [
          'رؤية ومراقبة مستمرة لحالة الأنظمة',
          'معالجة آمنة للأعطال عن بُعد',
          'حل أسرع لمشاكل البرمجيات اليومية',
          'حضور ميداني عند الحاجة للهاردوير أو الشبكات',
        ],
      },
      trustStrip: {
        text: 'وصول آمن ومُدار، ومسؤولية محلية واضحة. تتم جلسات الدعم عن بُعد ضمن صلاحيات محددة وموافقة المؤسسة، بإدارة فريق واحد في بغداد / حي الجامعة.',
      },
      qualifier: {
        eyebrow: 'تحديد نطاق الاحتياج',
        title: 'اطلب عرض سعر لخدمة Managed IT',
        subtitle:
          'حدد مواصفات بيئة عمل مؤسستك لتعبئة طلبك الفني تلقائياً ومراجعته من قبل فريقنا في بغداد.',
        workstationsLabel: 'عدد الحواسيب ومحطات العمل',
        workstationsOptions: [
          { id: '1-10', label: '1–10' },
          { id: '11-25', label: '11–25' },
          { id: '26-50', label: '26–50' },
          { id: '50+', label: '50+' },
        ],
        serversLabel: 'الخوادم (السيرفرات) والشبكة',
        serversOptions: [
          { id: 'none', label: 'حواسيب فقط' },
          { id: '1-2', label: '1–2 سيرفر' },
          { id: '3-5', label: '3–5 سيرفرات' },
          { id: '6+', label: '6+ سيرفرات' },
        ],
        sitesLabel: 'مواقع المكاتب',
        sitesOptions: [
          { id: 'single-baghdad', label: 'مقر واحد (بغداد)' },
          { id: 'multi-site', label: 'عدة مكاتب / فروع' },
        ],
        needsLabel: 'أولويات الدعم المطلوبة',
        needsOptions: [
          { id: 'rmm', label: 'المراقبة والإدارة عن بُعد' },
          { id: 'remote-helpdesk', label: 'الدعم الفني الآمن عن بُعد' },
          { id: 'onsite-baghdad', label: 'الحضور الميداني (بغداد)' },
          { id: 'network-care', label: 'رعاية السيرفرات والشبكات' },
        ],
        continueToFormBtn: 'المتابعة إلى نموذج عرض السعر',
        whatsappBriefBtn: 'إرسال التفاصيل عبر واتساب',
        noPricingNote:
          'يتم إعداد عروض الأسعار المؤسسية بعد المراجعة الفنية لبيئة عمل مؤسستك — بدون تسعير آلي عام.',
        briefHeader: 'ملف بيئة العمل لخدمة الإدارة والدعم الفني (Managed IT):',
        briefWorkstations: 'عدد الحواسيب',
        briefServers: 'السيرفرات',
        briefSites: 'المواقع',
        briefNeeds: 'الأولويات المطلوبة',
      },
      serviceDropdownLabel: 'الإدارة والدعم الفني (Managed IT — عن بُعد وميداني)',
    },
    about: {
      eyebrow: 'الرؤية والرسالة',
      heading: 'مصممة لضمان استمرارية الأعمال والكفاءة التشغيلية في العراق',
      visionLabel: 'رؤيتنا',
      visionText:
        'أن نكون المعماري الأول للبنية التحتية التقنية في العراق، وتمكين الجيل القادم من نمو المؤسسات عبر التميز في البرمجيات والشبكات.',
      missionLabel: 'رسالتنا',
      missionItems: [
        'تقديم دعم فني شامل وحلول تكنولوجيا معلومات مصممة خصيصاً لتشكل العمود الفقري لعمليات الشركات والمؤسسات في العراق.',
        'تطبيق استراتيجيات متقدمة في البرمجيات والبنية التحتية لتبسيط إجراءات العمل وتعظيم كفاءة وأداء المؤسسات.',
        'دمج الابتكار والتقنيات الحديثة لجعل الأنظمة المعقدة سهلة الاستخدام وعالية الفعالية في مختلف بيئات العمل المؤسسية.',
      ],
      blueprintNote: 'معيار كرو تيكس الهندسي • حلول الأعمال والمؤسسات',
    },
    process: {
      eyebrow: 'آلية العمل الهندسية',
      heading: 'منهجية تنفيذ منضبطة من المعاينة حتى التشغيل المستمر',
      steps: [
        {
          number: '01',
          title: 'التحليل والمعاينة الميدانية',
          summary:
            'دراسة فنية للبنية التحتية الحالية ومتطلبات التشغيل والظروف الميدانية للموقع.',
        },
        {
          number: '02',
          title: 'التصميم التقني وعرض السعر',
          summary:
            'إعداد المخطط التقني وجدول المواصفات وعرض سعر مؤسسي دقيق ومراجع فنياً.',
        },
        {
          number: '03',
          title: 'التنفيذ والتهيئة والتشغيل',
          summary:
            'التركيب المنظم، إطلاق الأنظمة البرمجية، إجراء اختبارات الجودة، وتسليم المشروع.',
        },
        {
          number: '04',
          title: 'الدعم الفني المستمر للمؤسسات',
          summary:
            'متابعة دورية، تشخيص استباقي، وصيانة فنية موثوقة لضمان استقرار الأنظمة مع نمو أعمالكم.',
        },
      ],
    },
    contact: {
      eyebrow: 'التواصل وطلب عروض الأسعار',
      heading: 'ابدأ دراسة مشروعك أو اطلب عرض سعر رسمي',
      lead: 'شاركنا متطلبات مؤسستك في الشبكات أو البرمجيات أو تجهيز الأجهزة أو منظومات المراقبة. سيقوم فريقنا الهندسي في بغداد بمراجعة طلبك وتقديم مقترح تقني متكامل.',
      infoTitle: 'قنوات التواصل الرسمية',
      infoSubtitle: 'كرو تيكس — المقر الرئيسي في بغداد',
      labels: {
        location: 'الموقع',
        phone: 'الهاتف / واتساب',
        email: 'البريد الإلكتروني الرسمي',
        website: 'الموقع الإلكتروني',
      },
      values: {
        location: 'بغداد / حي الجامعة',
        phone: VERIFIED_CONTACT.phoneDisplay,
        email: VERIFIED_CONTACT.email,
        website: VERIFIED_CONTACT.websiteDisplay,
      },
      directWhatsappBtn: 'تواصل مباشرة عبر واتساب',
      supportDeskTag: 'عمليات بغداد // مكتب الدعم الفني للشركات',
      supportDeskAlt: 'مكتب الدعم الفني والعمليات التقنية لشركة كرو تيكس في بغداد',
      submitError:
        'تعذر إرسال الطلب حالياً. يرجى المحاولة مجدداً أو التواصل مباشرة عبر واتساب.',
      formTitle: 'نموذج طلب عرض سعر للشركات',
      fields: {
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'مثال: طارق المنصور',
        companyName: 'اسم الشركة أو المؤسسة',
        companyNamePlaceholder: 'مثال: مجموعة الرافدين للخدمات اللوجستية',
        phone: 'رقم الهاتف / واتساب',
        phonePlaceholder: '+964 7XX XXX XXXX',
        email: 'البريد الإلكتروني للعمل',
        emailPlaceholder: 'name@company.com',
        servicePillar: 'الخدمة المطلوبة',
        servicePlaceholder: 'اختر إحدى الخدمات الأساسية',
        details: 'تفاصيل المشروع',
        detailsPlaceholder:
          'اذكر موقع المشروع، المتطلبات الفنية، حجم العمل التقديري، أو الجدول الزمني المطلوب...',
      },
      submitBtn: 'إرسال طلب عرض السعر',
      submittingBtn: 'جاري إرسال الطلب...',
      complianceNote:
        'تخضع جميع عروض الأسعار والمقترحات المؤسسية للمراجعة التقنية وضمان مطابقة معايير الجودة قبل إرسالها.',
      validation: {
        fullNameRequired: 'يرجى إدخال الاسم الكامل.',
        companyRequired: 'يرجى إدخال اسم الشركة أو المؤسسة.',
        phoneRequired: 'يرجى إدخال رقم الهاتف أو واتساب.',
        phoneInvalid: 'يرجى إدخال رقم هاتف صحيح (7 أرقام على الأقل).',
        emailRequired: 'يرجى إدخال البريد الإلكتروني.',
        emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
        serviceRequired: 'يرجى اختيار الخدمة المطلوبة.',
        detailsRequired: 'يرجى كتابة نبذة عن تفاصيل المشروع (10 أحرف على الأقل).',
      },
      confirmation: {
        title: 'تم استلام طلب عرض السعر بنجاح',
        referenceLabel: 'رقم المرجع',
        body: 'شكراً لتواصلكم مع كرو تيكس. تم تسجيل طلبكم للمراجعة الفنية من قبل فريقنا الهندسي في بغداد. وللتنسيق الأسرع، يمكنكم المتابعة مباشرة عبر واتساب مع تعبئة بيانات الطلب تلقائياً.',
        whatsappBtn: 'المتابعة عبر واتساب',
        newRequestBtn: 'إرسال طلب آخر',
      },
    },
    mobileBar: {
      whatsapp: 'واتساب',
      quote: 'اطلب عرض سعر',
    },
    footer: {
      navigationTitle: 'روابط سريعة',
      contactTitle: 'بيانات التواصل المعتمدة',
      legal:
        'جميع البُنى البرمجية وتصاميم الشبكات هي ملكية فكرية حصرية لشركة كرو تيكس (CROWTEKX). يُشترط الحصول على تفويض رسمي لأي استخدام خارجي لأطر عمل PERN Stack الخاصة بنا. © CROWTEKX. جميع الحقوق محفوظة.',
      locationShort: 'بغداد / حي الجامعة',
    },
  },
};


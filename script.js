/**
 * ============================================================================
 * AMIRA SAMEH PORTFOLIO — INTERACTIVE ENGINE & EDITABLE CONTENT STORE
 * Pure Vanilla JavaScript (no external frameworks).
 * ============================================================================
 */

/* ----------------------------------------------------------------------------
 * 1. CENTRAL CONFIGURATION (Edit your contact links & optional form endpoint)
 * -------------------------------------------------------------------------- */
const PORTFOLIO_CONFIG = {
  email: 'anirasameh1213@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/amira-sameh-khalil/', 
  linkedinDisplay: 'LinkedIn Profile',
  githubUrl: 'https://github.com/amirasameh22',
  githubDisplay: 'Github profile',
  // Leave empty until a real backend or form service (e.g. Formspree) is connected.
  // When empty, the form validates input honestly and offers mailto/copy fallbacks.
  contactEndpoint: ''
};

/* ----------------------------------------------------------------------------
 * 2. BILINGUAL STATIC TRANSLATIONS (EN / AR)
 * Note: About section strictly uses third-person wording and never describes
 * the portfolio owner as a student.
 * -------------------------------------------------------------------------- */
const TRANSLATIONS = {
  en: {
    metaTitle: 'Amira Sameh | AI & Machine Learning Enthusiast',
    a11y: { skipToContent: 'Skip to main content' },
    brand: { name: 'Amira Sameh', shortRole: 'AI & ML' },
    controls: {
      langLabel: 'AR',
      langAria: 'Switch to Arabic',
      themeAria: 'Toggle Light or Dark Mode',
      menuAria: 'Toggle Navigation Menu'
    },
    nav: {
      ariaLabel: 'Primary Navigation',
      home: 'Home',
      about: 'About',
      education: 'Education',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      certifications: 'Certifications',
      feedback: 'Feedback',
      services: 'Services',
      packages: 'Packages',
      contact: 'Contact'
    },
    common: {
      editableSlot: 'Editable Record',
      viewProject: 'View Project',
      github: 'GitHub (Placeholder)',
      demo: 'Live Demo (Placeholder)',
      requestPackage: 'Select Package'
    },
    disciplines: {
      ai: 'AI & Machine Learning',
      data: 'Data Analysis',
      uiux: 'UI/UX Design',
      technical: 'Technical Skills'
    },
    hero: {
      badge: 'AI & Machine Learning Enthusiast',
      name: 'Amira Sameh',
      subtitle: 'Electronics Engineering Background · AI & ML · Data Analysis · UI/UX Design',
      intro:
        'Designing intelligent machine learning solutions grounded in analytical rigor and thoughtful human-centered interfaces — bridging engineering logic, data insight, and refined digital experiences.',
      btnProjects: 'View My Projects',
      btnContact: 'Contact Me',
      btnCv: 'Download CV',
      statsAria: 'Portfolio Highlights',
      stat1Value: '[00+]',
      stat1Label: 'AI & ML Projects (Editable)',
      stat2Value: '[00+]',
      stat2Label: 'Data & UI/UX Works (Editable)',
      stat3Value: '3',
      stat3Label: 'Core Disciplines',
      photoAlt: 'Profile photo placeholder for Amira Sameh',
      photoCaption: 'Profile Photo Placeholder',
      scrollCue: 'Scroll to About section'
    },
    about: {
      eyebrow: 'Profile Overview',
      title: 'About Amira Sameh',
      roleBadge: 'Primary Focus: AI & Machine Learning',
      p1: 'Amira Sameh is an AI & Machine Learning Enthusiast with an academic background in Electronics Engineering. Combining structured engineering fundamentals with modern computational intelligence, she focuses on developing practical, interpretable models and technology-driven workflows.',
      p2: 'Alongside her primary specialization in Artificial Intelligence and Machine Learning, Amira actively practices Data Analysis and UI/UX Design. This multidisciplinary blend enables her to explore datasets systematically, uncover meaningful patterns, and present technical systems through clear, accessible, and user-centered interfaces.',
      btnCv: 'Download CV',
      btnConnect: 'Get in Touch',
      pillar1Tag: 'Primary Specialization',
      pillar1Title: 'AI & Machine Learning',
      pillar1Desc: 'Model experimentation, intelligent automation, supervised & unsupervised learning workflows, and applied AI problem-solving.',
      pillar2Title: 'Data Analysis',
      pillar2Desc: 'Exploratory data analysis, structured cleaning, visual storytelling, and metric-driven insight generation.',
      pillar3Title: 'UI/UX Design',
      pillar3Desc: 'User flows, wireframing, visual hierarchy, interactive prototyping, and cohesive design systems.',
      pillar4Title: 'Electronics Engineering',
      pillar4Desc: 'Analytical hardware-software grounding, mathematical modeling, signal logic, and systems thinking.'
    },
    education: {
      eyebrow: 'Academic Background',
      title: 'Education',
      degree: 'Electronics Engineering',
      university: 'Horus University – Faculty of Engineering',
      gradLabel: 'Study Period',
      gradYear: '2022 — 2027',
      detailsHeading: 'Academic Focus',
      detailsBody:
        'Developing a strong foundation in engineering principles, analytical thinking, mathematical modeling, and hardware-software systems, with an interest in applying these skills to Artificial Intelligence and Machine Learning.'
    },
    experience: {
      eyebrow: 'Training & Programs',
      title: 'Experience',
      subtitle:
        'Technical training and professional development in Artificial Intelligence and Machine Learning.',
      skillsLabel: 'Skills Gained',
      depi: {
        date: '[July – December  / 2026]',
        org: 'Digital Egypt Pioneers Initiative (DEPI)',
        program: 'Artificial Intelligence & Machine Learning Track',
        desc: 'Completed comprehensive technical training covering Python Programming, Statistics, Linear Algebra, Data Preprocessing, Visualization, Machine Learning, Deep Learning, Natural Language Processing, Computer Vision, Prompt Engineering, Azure AI, MLOps, MLflow, and Hugging Face, with a Capstone Project.',
        skill1: 'Python & Data Science',
        skill2: 'Machine Learning & Deep Learning',
        skill3: 'NLP & Computer Vision'
      },
      nti: {
        date: '[Start Date – End Date / Duration]',
        org: 'National Telecommunication Institute (NTI)',
        program: 'UI/UX Design Training Program',
        desc: 'Completed practical UI/UX design training focused on understanding user needs and creating intuitive digital experiences. Explored user research, user flows, wireframing, visual hierarchy, interactive prototyping, and usability principles while developing user-centered design solutions.',
        skill1: '[User Research]',
        skill2: '[Wireframing & Prototyping]',
        skill3: '[Design Systems]'
      },
    },
    skills: {
      eyebrow: 'Capabilities Matrix',
      title: 'Skills & Competencies',
      subtitle:
        'Organized across four core pillars with editable focus levels instead of arbitrary percentages. Update skill names and tiers directly in script.js.'
    },
    projects: {
      eyebrow: 'Selected & Upcoming Work',
      title: 'Projects',
      subtitle:
        'Three independent project collections across AI & Machine Learning, Data Analysis, and UI/UX Design. Click "View Project" on any card to inspect the full case study template.',
      filterAria: 'Filter projects by discipline',
      filterAll: 'All Disciplines',
      subsectionTagEditable: 'Independent Collection · Editable',
      caseStudyProblem: 'Problem & Objective',
      caseStudyApproach: 'Approach & Workflow',
      caseStudyOutcome: 'Outcome & Deliverables'
    },
    certifications: {
      eyebrow: 'Verified Credentials',
      title: 'Certifications',
      emptyBadge: 'Ready for Credentials',
      emptyTitle: 'Certifications Showcase — Coming Soon',
      emptyDesc:
        'This section is intentionally kept clean until verified certificates are added. It is structured to display certificate titles, issuing organizations, completion dates, and certificate image previews.',
      fieldTitle: 'Certificate Title',
      fieldIssuer: 'Issuing Organization',
      fieldDate: 'Issue Date',
      fieldImage: 'Certificate Image'
    },
    feedback: {
      eyebrow: 'Endorsements & Notes',
      title: 'Client & Collaborator Feedback',
      badge: 'Testimonials Placeholder',
      placeholderTitle: 'Dedicated Space for Authentic Reviews',
      placeholderDesc:
        'No fabricated testimonials are displayed here. This section is prepared to highlight genuine feedback from clients, collaborators, and mentors as projects and engagements conclude.'
    },
    services: {
      eyebrow: 'How Amira Can Help',
      title: 'Services',
      subtitle:
        'Multidisciplinary offerings led by AI & Machine Learning, supported by Data Analysis and UI/UX Design.',
      deliverablesLabel: 'Key Deliverables',
      inquireBtn: 'Inquire About Service',
      inquiryPrefix: 'Service Inquiry: ',
      ai: {
        tag: 'Primary Specialization',
        title: 'AI & Machine Learning Solutions',
        desc: 'Design, experimentation, and evaluation of machine learning pipelines tailored to classification, prediction, and intelligent automation tasks.',
        d1: 'Problem framing & data preprocessing pipeline',
        d2: 'Model training, tuning & comparative evaluation',
        d3: 'Reproducible notebooks & technical documentation',
        d4: '[Additional Deliverable — Editable]'
      },
      data: {
        tag: 'Analytics & Reporting',
        title: 'Data Analysis & Visualization',
        desc: 'Transforming raw datasets into structured insights, clear visual narratives, and decision-ready analytical summaries.',
        d1: 'Data cleaning, validation & exploratory analysis',
        d2: 'Interactive charts & KPI dashboard layouts',
        d3: 'Executive insight summary & recommendations',
        d4: '[Additional Deliverable — Editable]'
      },
      uiux: {
        tag: 'Product & Interface',
        title: 'UI/UX Design & Prototyping',
        desc: 'Crafting intuitive user journeys, clean interface systems, and clickable prototypes built around usability and visual clarity.',
        d1: 'User flows, information architecture & wireframes',
        d2: 'High-fidelity UI screens & design tokens',
        d3: 'Interactive Figma prototype & handoff notes',
        d4: '[Additional Deliverable — Editable]'
      }
    },
    packages: {
      eyebrow: 'Planning & Scope Options',
      title: 'Planning – Service Packages',
      subtitle:
        'Flexible package templates organized by discipline. Prices, timelines, and deliverables are editable placeholders until scopes are finalized.',
      tabsAria: 'Service package categories',
      tabAi: 'AI & ML Packages',
      tabData: 'Data Analysis Packages',
      tabUiux: 'UI/UX Design Packages',
      tabAll: 'Show All',
      deliveryLabel: 'Est. Delivery:',
      inquiryPrefix: 'Package Request: '
    },
    contact: {
      eyebrow: 'Start a Conversation',
      title: 'Get in Contact',
      subtitle:
        'Reach out for AI & Machine Learning collaborations, Data Analysis work, UI/UX Design inquiries, or general professional networking.',
      directTitle: 'Direct Channels',
      directDesc: 'Update your Email, LinkedIn, and GitHub details in PORTFOLIO_CONFIG inside script.js.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      copyEmailAria: 'Copy Email Address',
      form: {
        nameLabel: 'Full Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email Address',
        emailPlaceholder: 'name@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Project inquiry, service package, or collaboration',
        messageLabel: 'Message',
        messagePlaceholder: 'Share brief details about your project, timeline, or question...',
        submitBtn: 'Send Message',
        sendingBtn: 'Sending...',
        errName: 'Please enter your name (at least 2 characters).',
        errEmail: 'Please enter a valid email address.',
        errSubject: 'Please provide a brief subject.',
        errMessage: 'Please write a message of at least 10 characters.',
        noBackendTitle: 'Static Preview Notice — No Backend Connected Yet',
        noBackendBody:
          'Your message passed validation, and no backend email service is connected in PORTFOLIO_CONFIG.contactEndpoint yet. You can open this draft in your email client or copy it below.',
        openMailtoBtn: 'Open in Email App',
        copyDraftBtn: 'Copy Message',
        sendSuccess: 'Thank you! Your message has been sent successfully.',
        sendError: 'Unable to send right now. Please try again or use direct email.'
      }
    },
    footer: {
      tagline: 'AI & Machine Learning Enthusiast · Electronics Engineering · Data Analysis · UI/UX Design',
      navAria: 'Footer Navigation',
      copyright: '© 2026 Amira Sameh. All rights reserved.'
    },
    modal: {
      closeAria: 'Close project details modal',
      toolsHeading: 'Tools & Technologies',
      placeholderLinkNote: 'Links are placeholders — update URLs in script.js'
    },
    toasts: {
      emailCopied: 'Email address copied to clipboard.',
      draftCopied: 'Message draft copied to clipboard.',
      cvNotice: 'Downloading editable CV placeholder PDF.',
      linkNotSet: 'Placeholder link — add the real URL in script.js.',
      subjectPrefilled: 'Subject filled in the contact form below.'
    }
  },

  ar: {
    metaTitle: 'أميرة سامح | مهتمة بالذكاء الاصطناعي وتعلم الآلة',
    a11y: { skipToContent: 'الانتقال إلى المحتوى الرئيسي' },
    brand: { name: 'أميرة سامح', shortRole: 'ذكاء اصطناعي' },
    controls: {
      langLabel: 'EN',
      langAria: 'التبديل إلى اللغة الإنجليزية',
      themeAria: 'تبديل الوضع الفاتح والداكن',
      menuAria: 'فتح قائمة التنقل'
    },
    nav: {
      ariaLabel: 'القائمة الرئيسية',
      home: 'الرئيسية',
      about: 'نبذة عنها',
      education: 'التعليم',
      experience: 'الخبرات',
      skills: 'المهارات',
      projects: 'المشاريع',
      certifications: 'الشهادات',
      feedback: 'الآراء',
      services: 'الخدمات',
      packages: 'الباقات',
      contact: 'التواصل'
    },
    common: {
      editableSlot: 'سجل قابل للتعديل',
      viewProject: 'عرض المشروع',
      github: 'GitHub (رابط تجريبي)',
      demo: 'معاينة حية (تجريبي)',
      requestPackage: 'اختيار الباقة'
    },
    disciplines: {
      ai: 'الذكاء الاصطناعي وتعلم الآلة',
      data: 'تحليل البيانات',
      uiux: 'تصميم واجهات وتجربة المستخدم',
      technical: 'المهارات التقنية'
    },
    hero: {
      badge: 'مهتمة بالذكاء الاصطناعي وتعلم الآلة',
      name: 'أميرة سامح',
      subtitle: 'خلفية في هندسة الإلكترونيات · الذكاء الاصطناعي وتعلم الآلة · تحليل البيانات · تصميم UI/UX',
      intro:
        'تطوير حلول ذكية في تعلم الآلة ترتكز على الدقة التحليلية وتصميم واجهات رقمية متمحورة حول المستخدم — لربط المنطق الهندسي باستخلاص الرؤى من البيانات وتقديم تجارب استخدام متكاملة.',
      btnProjects: 'استعراض المشاريع',
      btnContact: 'تواصل معي',
      btnCv: 'تحميل السيرة الذاتية',
      statsAria: 'ملخص المؤشرات',
      stat1Value: '[00+]',
      stat1Label: 'مشاريع الذكاء الاصطناعي (قابل للتعديل)',
      stat2Value: '[00+]',
      stat2Label: 'أعمال التحليل والتصميم (قابل للتعديل)',
      stat3Value: '3',
      stat3Label: 'مجالات رئيسية',
      photoAlt: 'مساحة مخصصة للصورة الشخصية لأميرة سامح',
      photoCaption: 'مساحة الصورة الشخصية',
      scrollCue: 'الانتقال إلى قسم النبذة'
    },
    about: {
      eyebrow: 'نظرة عامة',
      title: 'عن أميرة سامح',
      roleBadge: 'التخصص الرئيسي: الذكاء الاصطناعي وتعلم الآلة',
      p1: 'أميرة سامح متخصصة ومهتمة بمجال الذكاء الاصطناعي وتعلم الآلة، وتمتلك خلفية أكاديمية في هندسة الإلكترونيات. تجمع بين الأسس الهندسية المنظمة وأساليب الحوسبة الذكية الحديثة، مع تركيز على بناء نماذج عملية قابلة للتفسير ومسارات عمل تقنية فعالة.',
      p2: 'إلى جانب تخصصها الرئيسي في الذكاء الاصطناعي وتعلم الآلة، تمارس أميرة تحليل البيانات وتصميم واجهات وتجربة المستخدم (UI/UX). يتيح لها هذا التنوع المعرفي استكشاف البيانات بصورة منهجية، واستخلاص الأنماط المؤثرة، وتقديم الأنظمة التقنية عبر واجهات واضحة وسلسة تضع المستخدم في قلب التصميم.',
      btnCv: 'تحميل السيرة الذاتية',
      btnConnect: 'ابدأ التواصل',
      pillar1Tag: 'التخصص الرئيسي',
      pillar1Title: 'الذكاء الاصطناعي وتعلم الآلة',
      pillar1Desc: 'بناء النماذج وتجربتها، الأتمتة الذكية، مسارات التعلم الموجه وغير الموجه، وتطبيقات الذكاء الاصطناعي العملية.',
      pillar2Title: 'تحليل البيانات',
      pillar2Desc: 'التحليل الاستكشافي للبيانات، تنظيفها وهيكلة المؤشرات، والسرد البصري للنتائج.',
      pillar3Title: 'تصميم UI/UX',
      pillar3Desc: 'تدفقات المستخدم، الهياكل التخطيطية، التسلسل البصري، النماذج التفاعلية، وبناء أنظمة التصميم.',
      pillar4Title: 'هندسة الإلكترونيات',
      pillar4Desc: 'تأسيس تحليلي يجمع بين المنطق الهندسي والنمذجة الرياضية والتفكير المنظومي.'
    },
    education: {
      eyebrow: 'الخلفية الأكاديمية',
      title: 'التعليم',
      degree: 'هندسة الإلكترونيات',
      university: '[اسم الجامعة / الكلية — نص قابل للتعديل]',
      gradLabel: 'سنة التخرج المتوقعة',
      gradYear: '[YYYY — قابل للتعديل]',
      detailsHeading: 'تفاصيل أكاديمية إضافية',
      detailsBody:
        '[مساحة قابلة للتعديل لإضافة التخصص الدقيق، المقررات الهندسية ذات الصلة، موضوع مشروع التخرج، أو الإنجازات الأكاديمية الموثقة.]'
    },
    experience: {
      eyebrow: 'البرامج والتدريبات',
      title: 'الخبرات والتدريب',
      subtitle:
        'برامج تدريبية وتأهيلية في التخصصات التقنية والتصميمية. جميع المسميات والمدد والأوصاف قابلة للتعديل دون بيانات مختلقة.',
      skillsLabel: 'المهارات المكتسبة',
      depi: {
        date: '[تاريخ البدء – تاريخ الانتهاء / المدة]',
        org: 'مبادرة رواد مصر الرقمية (DEPI)',
        program: '[مسمى البرنامج / المسار التدريبي — قابل للتعديل]',
        desc: '[وصف قابل للتعديل يوضح محاور التدريب العملي، الوحدات التقنية، العمل الجماعي، ونطاق المشروع التطبيقي ضمن المبادرة.]',
        skill1: '[مهارة 01]',
        skill2: '[مهارة 02]',
        skill3: '[مهارة 03]'
      },
      nti: {
        date: '[تاريخ البدء – تاريخ الانتهاء / المدة]',
        org: 'المعهد القومي للاتصالات (NTI)',
        program: 'برنامج تصميم واجهات وتجربة المستخدم (UI/UX Design)',
        desc: '[وصف قابل للتعديل يغطي أبحاث المستخدمين، رسم النماذج الأولية، أنظمة التصميم البصري، النماذج التفاعلية، واختبارات قابلية الاستخدام.]',
        skill1: '[أبحاث المستخدم]',
        skill2: '[النماذج الأولية والتفاعلية]',
        skill3: '[أنظمة التصميم]'
      },
      huawei: {
        date: '[تاريخ البدء – تاريخ الانتهاء / المدة]',
        org: 'تدريب Huawei Cloud',
        program: '[مسار الحوسبة السحابية / الذكاء الاصطناعي — قابل للتعديل]',
        desc: '[وصف قابل للتعديل حول مفاهيم البنية السحابية، خدمات المنصة، أساسيات نشر النماذج، والتطبيقات العملية.]',
        skill1: '[هندسة السحابة]',
        skill2: '[مهارة 02]',
        skill3: '[مهارة 03]'
      }
    },
    skills: {
      eyebrow: 'مصفوفة القدرات',
      title: 'المهارات والكفاءات',
      subtitle:
        'مقسمة إلى أربعة محاور أساسية مع مستويات تركيز قابلة للتعديل بدلاً من النسب المئوية العشوائية. يمكن تعديل الأسماء والمستويات بسهولة من script.js.'
    },
    projects: {
      eyebrow: 'الأعمال والمشاريع',
      title: 'المشاريع',
      subtitle:
        'ثلاث مجموعات مشاريع مستقلة في الذكاء الاصطناعي وتعلم الآلة، تحليل البيانات، وتصميم UI/UX. اضغط على «عرض المشروع» لمعاينة تفاصيل دراسة الحالة.',
      filterAria: 'تصفية المشاريع حسب المجال',
      filterAll: 'جميع المجالات',
      subsectionTagEditable: 'مجموعة مستقلة · قابلة للتعديل',
      caseStudyProblem: 'المشكلة والهدف',
      caseStudyApproach: 'المنهجية ومسار العمل',
      caseStudyOutcome: 'النتائج والمخرجات'
    },
    certifications: {
      eyebrow: 'الاعتمادات الموثقة',
      title: 'الشهادات',
      emptyBadge: 'مساحة جاهزة للشهادات',
      emptyTitle: 'قسم الشهادات — قريباً',
      emptyDesc:
        'تم الحفاظ على هذا القسم فارغاً بشكل منظم لحين إضافة الشهادات المعتمدة، وهو مجهز لعرض اسم الشهادة والجهة المانحة وتاريخ الإصدار وصورة الشهادة.',
      fieldTitle: 'عنوان الشهادة',
      fieldIssuer: 'الجهة المانحة',
      fieldDate: 'تاريخ الإصدار',
      fieldImage: 'صورة الشهادة'
    },
    feedback: {
      eyebrow: 'التوصيات والآراء',
      title: 'آراء العملاء والمتعاونين',
      badge: 'مساحة للآراء المستقبلية',
      placeholderTitle: 'مساحة مخصصة للتقييمات الحقيقية',
      placeholderDesc:
        'لا يتم عرض أي تقييمات غير حقيقية هنا. هذا القسم مخصص لاستقبال وإبراز الآراء الصادقة من العملاء والمشرفين والمتعاونين بعد إتمام المشاريع.'
    },
    services: {
      eyebrow: 'مجالات التعاون',
      title: 'الخدمات',
      subtitle:
        'خدمات احترافية يقودها مجال الذكاء الاصطناعي وتعلم الآلة، ويدعمها تحليل البيانات وتصميم UI/UX.',
      deliverablesLabel: 'أبرز المخرجات',
      inquireBtn: 'استفسر عن الخدمة',
      inquiryPrefix: 'استفسار عن خدمة: ',
      ai: {
        tag: 'التخصص الرئيسي',
        title: 'حلول الذكاء الاصطناعي وتعلم الآلة',
        desc: 'تصميم وتجربة وتقييم مسارات تعلم الآلة لمهام التصنيف والتنبؤ والأتمتة الذكية.',
        d1: 'صياغة المشكلة وإعداد مسار معالجة البيانات',
        d2: 'تدريب النماذج وضبط المعاملات والمقارنة التحليلية',
        d3: 'دفاتر برمجية موثقة وقابلة لإعادة التشغيل',
        d4: '[مخرج إضافي — قابل للتعديل]'
      },
      data: {
        tag: 'التحليل والتقارير',
        title: 'تحليل البيانات والتصور البصري',
        desc: 'تحويل البيانات الخام إلى رؤى منظمة ومخططات واضحة وتقارير تدعم اتخاذ القرار.',
        d1: 'تنظيف البيانات والتحقق منها والتحليل الاستكشافي',
        d2: 'مخططات تفاعلية وهياكل لوحات مؤشرات الأداء',
        d3: 'ملخص تنفيذي بالنتائج والتوصيات',
        d4: '[مخرج إضافي — قابل للتعديل]'
      },
      uiux: {
        tag: 'المنتجات والواجهات',
        title: 'تصميم UI/UX والنماذج التفاعلية',
        desc: 'تصميم رحلات مستخدم بديهية وأنظمة واجهات متناسقة ونماذج أولية قابلة للنقر.',
        d1: 'تدفقات المستخدم وهيكلة المعلومات والرسوم التخطيطية',
        d2: 'شاشات عالية الدقة ونظام ألوان وخطوط متكامل',
        d3: 'نموذج Figma تفاعلي وملاحظات التسليم',
        d4: '[مخرج إضافي — قابل للتعديل]'
      }
    },
    packages: {
      eyebrow: 'التخطيط وباقات العمل',
      title: 'التخطيط – باقات الخدمات',
      subtitle:
        'قوالب باقات مرنة مصنفة حسب المجال. الأسعار والمدد الزمنية والمخرجات موضوعة كعناصر قابلة للتعديل لحين اعتمادها.',
      tabsAria: 'تصنيفات باقات الخدمات',
      tabAi: 'باقات الذكاء الاصطناعي وتعلم الآلة',
      tabData: 'باقات تحليل البيانات',
      tabUiux: 'باقات تصميم UI/UX',
      tabAll: 'عرض الكل',
      deliveryLabel: 'مدة التسليم التقديرية:',
      inquiryPrefix: 'طلب باقة: '
    },
    contact: {
      eyebrow: 'ابدأ محادثة',
      title: 'تواصل معي',
      subtitle:
        'للتعاون في مشاريع الذكاء الاصطناعي وتعلم الآلة، تحليل البيانات، تصميم UI/UX، أو التواصل المهني.',
      directTitle: 'قنوات التواصل المباشرة',
      directDesc: 'يمكن تعديل البريد الإلكتروني وروابط LinkedIn وGitHub من PORTFOLIO_CONFIG داخل script.js.',
      emailLabel: 'البريد الإلكتروني',
      linkedinLabel: 'لينكدإن (LinkedIn)',
      githubLabel: 'جيت هاب (GitHub)',
      copyEmailAria: 'نسخ البريد الإلكتروني',
      form: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'اكتب اسمك',
        emailLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'name@example.com',
        subjectLabel: 'الموضوع',
        subjectPlaceholder: 'استفسار عن مشروع، باقة خدمة، أو تعاون',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'شارك تفاصيل موجزة عن المشروع أو الجدول الزمني أو سؤالك...',
        submitBtn: 'إرسال الرسالة',
        sendingBtn: 'جارٍ الإرسال...',
        errName: 'يرجى إدخال الاسم (حرفان على الأقل).',
        errEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
        errSubject: 'يرجى كتابة موضوع الرسالة.',
        errMessage: 'يرجى كتابة رسالة لا تقل عن 10 أحرف.',
        noBackendTitle: 'معاينة ثابتة — لم يتم ربط خادم إرسال بعد',
        noBackendBody:
          'تم التحقق من صحة البيانات، ولم يتم ربط خدمة بريد إلكتروني في PORTFOLIO_CONFIG.contactEndpoint حتى الآن. يمكنك فتح المسودة في تطبيق البريد أو نسخها مباشرة.',
        openMailtoBtn: 'فتح في تطبيق البريد',
        copyDraftBtn: 'نسخ نص الرسالة',
        sendSuccess: 'شكراً لك! تم إرسال رسالتك بنجاح.',
        sendError: 'تعذر الإرسال حالياً. يرجى المحاولة لاحقاً أو استخدام البريد المباشر.'
      }
    },
    footer: {
      tagline: 'مهتمة بالذكاء الاصطناعي وتعلم الآلة · هندسة الإلكترونيات · تحليل البيانات · تصميم UI/UX',
      navAria: 'روابط التذييل',
      copyright: '© 2026 أميرة سامح. جميع الحقوق محفوظة.'
    },
    modal: {
      closeAria: 'إغلاق نافذة تفاصيل المشروع',
      toolsHeading: 'الأدوات والتقنيات',
      placeholderLinkNote: 'الروابط الحالية تجريبية — حدّثها من script.js'
    },
    toasts: {
      emailCopied: 'تم نسخ البريد الإلكتروني.',
      draftCopied: 'تم نسخ مسودة الرسالة.',
      cvNotice: 'جارٍ تحميل ملف السيرة الذاتية التجريبي (PDF).',
      linkNotSet: 'رابط تجريبي — أضف الرابط الفعلي في script.js.',
      subjectPrefilled: 'تم تعبئة الموضوع تلقائياً في نموذج التواصل.'
    }
  }
};

/* ----------------------------------------------------------------------------
 * 3. EDITABLE DATA COLLECTIONS (Skills, Projects, Service Packages)
 * -------------------------------------------------------------------------- */
const PORTFOLIO_DATA = {
  skills: [
    {
      id: 'ai',
      primary: true,
      badgeTone: 'coral',
      title: { en: 'AI & Machine Learning', ar: 'الذكاء الاصطناعي وتعلم الآلة' },
      badge: { en: 'Primary Focus', ar: 'التخصص الرئيسي' },
      items: [
        { name: { en: 'Python for AI & ML', ar: 'بايثون للذكاء الاصطناعي وتعلم الآلة' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 4 },
        { name: { en: 'Supervised & Unsupervised Learning', ar: 'التعلم الموجه وغير الموجه' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Deep Learning & Neural Networks', ar: 'التعلم العميق والشبكات العصبية' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Scikit-learn / TensorFlow / PyTorch', ar: 'Scikit-learn / TensorFlow / PyTorch' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Model Evaluation & Feature Engineering', ar: 'تقييم النماذج وهندسة الخصائص' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 }
      ]
    },
    {
      id: 'data',
      primary: false,
      badgeTone: 'sage',
      title: { en: 'Data Analysis', ar: 'تحليل البيانات' },
      badge: { en: 'Analytics', ar: 'التحليلات' },
      items: [
        { name: { en: 'Data Cleaning & Wrangling', ar: 'تنظيف البيانات ومعالجتها' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Exploratory Data Analysis (EDA)', ar: 'التحليل الاستكشافي للبيانات (EDA)' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Pandas & NumPy', ar: 'Pandas و NumPy' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Data Visualization & Dashboards', ar: 'تصور البيانات ولوحات المؤشرات' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'SQL / Spreadsheet Modeling', ar: 'SQL ونمذجة الجداول' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 2 }
      ]
    },
    {
      id: 'uiux',
      primary: false,
      badgeTone: 'peach',
      title: { en: 'UI/UX Design', ar: 'تصميم واجهات وتجربة المستخدم' },
      badge: { en: 'Design', ar: 'التصميم' },
      items: [
        { name: { en: 'User Research & Personas', ar: 'أبحاث المستخدم وشخصيات الاستخدام' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Wireframing & User Flows', ar: 'الرسوم التخطيطية وتدفقات المستخدم' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Figma & Interactive Prototyping', ar: 'Figma والنماذج التفاعلية' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Design Systems & Typography', ar: 'أنظمة التصميم والخطوط' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Usability Testing', ar: 'اختبار قابلية الاستخدام' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 2 }
      ]
    },
    {
      id: 'technical',
      primary: false,
      badgeTone: 'sage',
      title: { en: 'Technical Skills', ar: 'المهارات التقنية' },
      badge: { en: 'Engineering', ar: 'هندسي وتقني' },
      items: [
        { name: { en: 'Electronics Engineering Fundamentals', ar: 'أساسيات هندسة الإلكترونيات' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 4 },
        { name: { en: 'Cloud Fundamentals (Huawei Cloud)', ar: 'أساسيات الحوسبة السحابية' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 2 },
        { name: { en: 'HTML5, CSS3 & Vanilla JavaScript', ar: 'HTML5 و CSS3 و JavaScript' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Git & GitHub Version Control', ar: 'إدارة الإصدارات عبر Git و GitHub' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 },
        { name: { en: 'Problem Solving & Documentation', ar: 'حل المشكلات والتوثيق التقني' }, level: { en: '[Editable Level]', ar: '[المستوى قابل للتعديل]' }, dots: 3 }
      ]
    }
  ],

  
projects: [
  // AI & Machine Learning
  {
    id: 'ai-sign-language',
    category: 'ai',
    image: 'assets/images/sign-language-project.png',
    title: {
      en: 'Sign Language to Arabic Translation',
      ar: 'ترجمة لغة الإشارة إلى اللغة العربية'
    },
    description: {
      en: 'An AI-powered project that explores sign language recognition and translates recognized signs into Arabic text.',
      ar: 'مشروع يعتمد على الذكاء الاصطناعي للتعرف على إشارات لغة الإشارة وتحويلها إلى نص باللغة العربية.'
    },
    tools: ['Python', 'Machine Learning', 'Computer Vision', 'Deep Learning'],
    githubUrl: '',
    demoUrl: '',
    caseStudy: {
      problem: {
        en: 'Communication barriers between sign language users and people who do not understand sign language.',
        ar: 'صعوبة التواصل بين مستخدمي لغة الإشارة والأشخاص الذين لا يفهمونها.'
      },
      approach: {
        en: 'Exploring image processing and machine learning techniques to recognize sign language gestures and map them to Arabic text.',
        ar: 'استكشاف تقنيات معالجة الصور وتعلم الآلة للتعرف على إشارات لغة الإشارة وربطها بالنص العربي.'
      },
      outcome: {
        en: 'A sign language translation project focused on improving accessibility and communication.',
        ar: 'مشروع لترجمة لغة الإشارة يهدف إلى تحسين إمكانية الوصول والتواصل.'
      }
    }
  },
  {
    id: 'ai-customer-churn',
    category: 'ai',
    image: 'assets/images/customer-churn.png',
    title: {
      en: 'AI Customer Churn Prediction',
      ar: 'التنبؤ بفقدان العملاء باستخدام الذكاء الاصطناعي'
    },
    description: {
      en: 'A machine learning project designed to identify customers who may stop using a service based on customer data and behavioral patterns.',
      ar: 'مشروع تعلم آلة يهدف إلى تحديد العملاء المتوقع توقفهم عن استخدام الخدمة اعتمادًا على بياناتهم وأنماط سلوكهم.'
    },
    tools: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'],
    githubUrl: '',
    demoUrl: '',
    caseStudy: {
      problem: {
        en: 'Businesses need to identify customers who are likely to leave their services.',
        ar: 'تحتاج الشركات إلى تحديد العملاء المحتمل مغادرتهم للخدمة.'
      },
      approach: {
        en: 'Analyzing customer attributes, preparing the dataset, and exploring classification models for churn prediction.',
        ar: 'تحليل خصائص العملاء وتجهيز البيانات واستكشاف نماذج التصنيف للتنبؤ بفقدان العملاء.'
      },
      outcome: {
        en: 'A predictive analytics concept for identifying potential customer churn and supporting retention decisions.',
        ar: 'تصور تحليلي تنبؤي لتحديد احتمالية فقدان العملاء ودعم قرارات الاحتفاظ بهم.'
      }
    }
  },

  // Data Analysis
  {
    id: 'data-sales-dashboard',
    category: 'data',
    image: 'assets/images/sales-dashboard.png',
    title: {
      en: 'Sales Performance Dashboard',
      ar: 'لوحة تحليل أداء المبيعات'
    },
    description: {
      en: 'A sales analytics dashboard concept for monitoring revenue, sales trends, product performance, and key business indicators.',
      ar: 'تصور للوحة تحليل مبيعات لمتابعة الإيرادات واتجاهات المبيعات وأداء المنتجات ومؤشرات الأعمال الرئيسية.'
    },
    tools: ['Data Analysis', 'Excel / Power BI', 'Data Visualization', 'KPIs'],
    githubUrl: '',
    demoUrl: '',
    caseStudy: {
      problem: {
        en: 'Raw sales data can make it difficult to monitor business performance and identify important trends.',
        ar: 'قد تجعل بيانات المبيعات الخام متابعة أداء الأعمال واكتشاف الاتجاهات أمرًا صعبًا.'
      },
      approach: {
        en: 'Organizing sales data, defining key performance indicators, and presenting insights through charts and dashboard visuals.',
        ar: 'تنظيم بيانات المبيعات وتحديد مؤشرات الأداء الرئيسية وعرض الرؤى باستخدام الرسوم البيانية ولوحات المعلومات.'
      },
      outcome: {
        en: 'A visual dashboard concept for communicating sales performance and supporting business decisions.',
        ar: 'تصور لوحة معلومات مرئية لعرض أداء المبيعات ودعم اتخاذ القرارات.'
      }
    }
  },
  {
    id: 'data-customer-behavior',
    category: 'data',
    image: 'assets/images/customer-behavior.png',
    title: {
      en: 'Customer Behavior Analysis',
      ar: 'تحليل سلوك العملاء'
    },
    description: {
      en: 'An analytical project focused on exploring customer behavior, identifying patterns, and segmenting customers based on shared characteristics.',
      ar: 'مشروع تحليلي يركز على دراسة سلوك العملاء واكتشاف الأنماط وتقسيم العملاء وفقًا للخصائص المشتركة.'
    },
    tools: ['Python', 'Pandas', 'NumPy', 'Data Visualization'],
    githubUrl: '',
    demoUrl: '',
    caseStudy: {
      problem: {
        en: 'Understanding customer preferences and behavior is essential for improving products and marketing strategies.',
        ar: 'فهم تفضيلات العملاء وسلوكهم أمر مهم لتحسين المنتجات واستراتيجيات التسويق.'
      },
      approach: {
        en: 'Exploratory data analysis, pattern identification, and customer segmentation based on available data.',
        ar: 'التحليل الاستكشافي للبيانات واكتشاف الأنماط وتقسيم العملاء بناءً على البيانات المتاحة.'
      },
      outcome: {
        en: 'An analytical framework for understanding customer groups and supporting data-driven decisions.',
        ar: 'إطار تحليلي لفهم مجموعات العملاء ودعم القرارات المبنية على البيانات.'
      }
    }
  },

  // UI/UX Design
  {
    id: 'uiux-darna',
    category: 'uiux',
    image: 'assets/images/darna.png',
    title: {
      en: 'Darna – Furniture E-commerce',
      ar: 'دارنا – متجر إلكتروني للأثاث'
    },
    description: {
      en: 'A furniture e-commerce UI/UX design concept focused on presenting products and creating a smooth shopping experience.',
      ar: 'تصميم تجربة وواجهة مستخدم لمتجر أثاث إلكتروني يركز على عرض المنتجات وتسهيل تجربة التسوق.'
    },
    tools: ['Figma', 'UI Design', 'UX Design', 'Prototyping'],
    githubUrl: '',
    demoUrl: '',
    caseStudy: {
      problem: {
        en: 'Creating a clear and convenient online shopping experience for furniture customers.',
        ar: 'إنشاء تجربة تسوق إلكترونية واضحة ومريحة لعملاء الأثاث.'
      },
      approach: {
        en: 'Designing user flows, organizing product categories, and creating interface layouts and prototypes.',
        ar: 'تصميم تدفقات المستخدم وتنظيم فئات المنتجات وإنشاء الواجهات والنماذج الأولية.'
      },
      outcome: {
        en: 'A furniture shopping interface concept with an organized product browsing experience.',
        ar: 'تصور لواجهة متجر أثاث يوفر تجربة منظمة لاستعراض المنتجات.'
      }
    }
  },
  {
    id: 'uiux-rehlty',
    category: 'uiux',
    image: 'assets/images/rehlty.jpeg',
    title: {
      en: 'Rehlty – AI Travel Planning App',
      ar: 'رحلتي – تطبيق تخطيط الرحلات بالذكاء الاصطناعي'
    },
    description: {
      en: 'A collaborative UI/UX project exploring an AI-powered travel planning experience, destination discovery, and travel community features.',
      ar: 'مشروع UI/UX جماعي يستكشف تجربة تخطيط الرحلات بالذكاء الاصطناعي واكتشاف الوجهات وخصائص مجتمع المسافرين.'
    },
    tools: ['Figma', 'UI/UX Design', 'User Flows', 'Prototyping'],
    githubUrl: '',
    demoUrl: '',
    caseStudy: {
      problem: {
        en: 'Travelers need a more organized way to discover destinations and plan personalized trips.',
        ar: 'يحتاج المسافرون إلى طريقة أكثر تنظيمًا لاكتشاف الوجهات وتخطيط رحلات تناسب احتياجاتهم.'
      },
      approach: {
        en: 'Collaboratively exploring user journeys, travel discovery screens, AI trip planning flows, and community interfaces.',
        ar: 'العمل الجماعي على رحلات المستخدم وشاشات اكتشاف الوجهات وتدفقات تخطيط الرحلات بالذكاء الاصطناعي وواجهات المجتمع.'
      },
      outcome: {
        en: 'A collaborative travel app design concept combining destination discovery, AI trip planning, and community features.',
        ar: 'تصور تصميم جماعي لتطبيق سفر يجمع بين اكتشاف الوجهات وتخطيط الرحلات بالذكاء الاصطناعي وخصائص المجتمع.'
      }
    }
  }
],

  packages: {
     ai: {
    title: {
      en: 'AI & Machine Learning Packages',
      ar: 'باقات الذكاء الاصطناعي وتعلم الآلة'
    },
    cards: [
      {
        featured: false,
        tier: { en: 'Basic', ar: 'أساسية' },
        name: {
          en: 'ML Starter',
          ar: 'بداية تعلم الآلة'
        },
        price: { en: '$25', ar: '$25' },
        description: {
          en: 'A practical starting point for exploring your dataset and building a baseline machine learning model.',
          ar: 'بداية عملية لاستكشاف مجموعة البيانات وبناء نموذج أولي لتعلم الآلة.'
        },
        features: [
          { en: 'Dataset review and preparation', ar: 'فحص البيانات وتجهيزها' },
          { en: 'Basic data preprocessing', ar: 'المعالجة الأولية للبيانات' },
          { en: 'One baseline ML model', ar: 'بناء نموذج تعلم آلة أساسي' },
          { en: 'Basic performance evaluation', ar: 'تقييم مبدئي لأداء النموذج' }
        ],
        delivery: { en: '3 Days', ar: '3 أيام' }
      },
      {
        featured: true,
        tier: { en: 'Standard', ar: 'متكاملة' },
        name: {
          en: 'ML Model Development',
          ar: 'تطوير نموذج تعلم الآلة'
        },
        price: { en: '$60', ar: '$60' },
        description: {
          en: 'A complete machine learning workflow with data preparation, model experimentation, and performance evaluation.',
          ar: 'مسار متكامل لتعلم الآلة يشمل تجهيز البيانات وتجربة النماذج وتقييم الأداء.'
        },
        features: [
          { en: 'Data cleaning and preprocessing', ar: 'تنظيف البيانات ومعالجتها' },
          { en: 'Feature engineering', ar: 'هندسة الخصائص' },
          { en: 'Training and comparing up to 2 models', ar: 'تدريب ومقارنة نموذجين' },
          { en: 'Model evaluation and tuning', ar: 'تقييم النموذج وتحسين أدائه' },
          { en: 'Clean code and results report', ar: 'كود منظم وتقرير بالنتائج' }
        ],
        delivery: { en: '5–7 Days', ar: '5–7 أيام' }
      },
      {
        featured: false,
        tier: { en: 'Premium', ar: 'متقدمة' },
        name: {
          en: 'Custom AI Prototype',
          ar: 'نموذج ذكاء اصطناعي مخصص'
        },
        price: { en: '$120', ar: '$120' },
        description: {
          en: 'A customized AI/ML prototype designed around your project requirements, including model development and a simple demonstration interface.',
          ar: 'نموذج ذكاء اصطناعي مخصص وفقًا لمتطلبات مشروعك، يشمل تطوير النموذج وواجهة عرض تجريبية بسيطة.'
        },
        features: [
          { en: 'Project requirements analysis', ar: 'تحليل متطلبات المشروع' },
          { en: 'Customized ML or DL model', ar: 'بناء نموذج تعلم آلة أو تعلم عميق مخصص' },
          { en: 'Model training and optimization', ar: 'تدريب النموذج وتحسين أدائه' },
          { en: 'Simple interactive demo interface', ar: 'واجهة تجريبية تفاعلية بسيطة' },
          { en: 'Documentation and project handoff', ar: 'التوثيق وتسليم ملفات المشروع' }
        ],
        delivery: { en: '10–14 Days', ar: '10–14 يومًا' }
      }
    ]
  },

  // Data Analysis
  data: {
    title: {
      en: 'Data Analysis Packages',
      ar: 'باقات تحليل البيانات'
    },
    cards: [
      {
        featured: false,
        tier: { en: 'Basic', ar: 'أساسية' },
        name: {
          en: 'Data Cleaning',
          ar: 'تنظيف البيانات'
        },
        price: { en: '$15', ar: '$15' },
        description: {
          en: 'Organize and clean your dataset to make it ready for further analysis.',
          ar: 'تنظيم وتنظيف مجموعة البيانات لتصبح جاهزة للتحليل.'
        },
        features: [
          { en: 'Up to 500 data records', ar: 'حتى 500 سجل بيانات' },
          { en: 'Remove duplicate records', ar: 'إزالة السجلات المكررة' },
          { en: 'Handle missing values', ar: 'معالجة القيم المفقودة' },
          { en: 'Standardize data formats', ar: 'توحيد تنسيقات البيانات' },
          { en: 'Cleaned Excel or CSV file', ar: 'تسليم ملف Excel أو CSV منظم' }
        ],
        delivery: { en: '2 Days', ar: 'يومان' }
      },
      {
        featured: true,
        tier: { en: 'Standard', ar: 'متكاملة' },
        name: {
          en: 'Data Analysis & Insights',
          ar: 'تحليل البيانات واستخراج الرؤى'
        },
        price: { en: '$35', ar: '$35' },
        description: {
          en: 'Explore your data, discover meaningful patterns, and present insights through clear visualizations.',
          ar: 'استكشاف البيانات واكتشاف الأنماط المهمة وعرض النتائج من خلال رسوم بيانية واضحة.'
        },
        features: [
          { en: 'Data cleaning and preparation', ar: 'تنظيف البيانات وتجهيزها' },
          { en: 'Exploratory Data Analysis (EDA)', ar: 'التحليل الاستكشافي للبيانات' },
          { en: 'Identify trends and patterns', ar: 'اكتشاف الاتجاهات والأنماط' },
          { en: 'Charts and data visualizations', ar: 'رسوم بيانية وتصورات للبيانات' },
          { en: 'Key findings summary', ar: 'ملخص بأهم النتائج' }
        ],
        delivery: { en: '4–5 Days', ar: '4–5 أيام' }
      },
      {
        featured: false,
        tier: { en: 'Premium', ar: 'متقدمة' },
        name: {
          en: 'Interactive Analytics Dashboard',
          ar: 'لوحة تحليل بيانات تفاعلية'
        },
        price: { en: '$75', ar: '$75' },
        description: {
          en: 'Turn your data into an interactive dashboard with meaningful KPIs and business insights.',
          ar: 'تحويل بياناتك إلى لوحة معلومات تفاعلية تحتوي على مؤشرات أداء ورؤى تحليلية.'
        },
        features: [
          { en: 'Data cleaning and modeling', ar: 'تنظيف البيانات ونمذجتها' },
          { en: 'Define relevant KPIs', ar: 'تحديد مؤشرات الأداء المناسبة' },
          { en: 'Interactive dashboard design', ar: 'تصميم لوحة معلومات تفاعلية' },
          { en: 'Charts and performance indicators', ar: 'رسوم بيانية ومؤشرات أداء' },
          { en: 'Analytical report and insights', ar: 'تقرير تحليلي وأهم النتائج' }
        ],
        delivery: { en: '7–10 Days', ar: '7–10 أيام' }
      }
    ]
  },

  // UI/UX Design
  uiux: {
    title: {
      en: 'UI/UX Design Packages',
      ar: 'باقات تصميم واجهات وتجربة المستخدم'
    },
    cards: [
      {
        featured: false,
        tier: { en: 'Basic', ar: 'أساسية' },
        name: {
          en: 'UI Design Starter',
          ar: 'بداية تصميم الواجهات'
        },
        price: { en: '$20', ar: '$20' },
        description: {
          en: 'A clean and modern design for a small set of mobile app screens.',
          ar: 'تصميم بسيط وعصري لمجموعة صغيرة من شاشات تطبيقات الهاتف.'
        },
        features: [
          { en: 'Up to 3 mobile app screens', ar: 'حتى 3 شاشات لتطبيق الهاتف' },
          { en: 'Color and typography selection', ar: 'اختيار الألوان والخطوط' },
          { en: 'Basic layout and visual hierarchy', ar: 'تنظيم العناصر والتسلسل البصري' },
          { en: 'Editable Figma file', ar: 'ملف Figma قابل للتعديل' }
        ],
        delivery: { en: '3–4 Days', ar: '3–4 أيام' }
      },
      {
        featured: true,
        tier: { en: 'Standard', ar: 'متكاملة' },
        name: {
          en: 'Complete UI/UX Design',
          ar: 'تصميم واجهة وتجربة مستخدم متكاملة'
        },
        price: { en: '$50', ar: '$50' },
        description: {
          en: 'A user-centered design experience combining user flows, polished screens, and an interactive prototype.',
          ar: 'تجربة تصميم تتمحور حول المستخدم وتشمل تدفقات الاستخدام والشاشات النهائية والنموذج التفاعلي.'
        },
        features: [
          { en: 'Up to 6 app screens', ar: 'حتى 6 شاشات للتطبيق' },
          { en: 'User flows and wireframes', ar: 'تدفقات المستخدم والنماذج التخطيطية' },
          { en: 'High-fidelity UI design', ar: 'تصميم واجهات عالية الدقة' },
          { en: 'Interactive Figma prototype', ar: 'نموذج تفاعلي باستخدام Figma' },
          { en: 'Organized design file', ar: 'ملف تصميم منظم' }
        ],
        delivery: { en: '6–7 Days', ar: '6–7 أيام' }
      },
      {
        featured: false,
        tier: { en: 'Premium', ar: 'متقدمة' },
        name: {
          en: 'Full Product Design',
          ar: 'تصميم منتج رقمي متكامل'
        },
        price: { en: '$100', ar: '$100' },
        description: {
          en: 'A comprehensive UI/UX design package for digital products with a consistent visual system and detailed prototype.',
          ar: 'باقة تصميم شاملة للمنتجات الرقمية مع نظام بصري متناسق ونموذج تفاعلي متكامل.'
        },
        features: [
          { en: 'Up to 12 app or web screens', ar: 'حتى 12 شاشة للتطبيق أو الموقع' },
          { en: 'User flows and wireframes', ar: 'تدفقات المستخدم والنماذج التخطيطية' },
          { en: 'High-fidelity UI design', ar: 'تصميم واجهات عالية الدقة' },
          { en: 'Interactive Figma prototype', ar: 'نموذج تفاعلي باستخدام Figma' },
          { en: 'Basic design system and components', ar: 'نظام تصميم ومكونات أساسية' },
          { en: 'Developer handoff documentation', ar: 'توثيق لتسليم التصميم للمطور' }
        ],
        delivery: { en: '10–14 Days', ar: '10–14 يومًا' }
        }
      ]
    }
  }
};

/* ----------------------------------------------------------------------------
 * 4. APPLICATION STATE
 * -------------------------------------------------------------------------- */
const state = {
  lang: localStorage.getItem('amira_portfolio_lang') || 'en',
  theme:
    localStorage.getItem('amira_portfolio_theme') ||
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  projectFilter: 'all',
  packageFilter: 'ai',
  activeModalProjectId: null,
  lastFocusedElement: null
};

/* ----------------------------------------------------------------------------
 * 5. HELPER UTILITIES
 * -------------------------------------------------------------------------- */
function getNestedTranslation(langObj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), langObj);
}

function t(key) {
  return getNestedTranslation(TRANSLATIONS[state.lang], key) ?? getNestedTranslation(TRANSLATIONS.en, key) ?? key;
}

function localize(obj) {
  if (typeof obj === 'string') return obj;
  if (!obj) return '';
  return obj[state.lang] || obj.en || '';
}

let toastTimer = null;
function showToast(message) {
  const toastEl = document.getElementById('toastNotice');
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3200);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ----------------------------------------------------------------------------
 * 6. THEME & LANGUAGE MANAGEMENT
 * -------------------------------------------------------------------------- */
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('amira_portfolio_theme', theme);
}

function applyLanguage(lang) {
  state.lang = lang;
  const isRtl = lang === 'ar';
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
  document.title = t('metaTitle');
  localStorage.setItem('amira_portfolio_lang', lang);

  // Update language button text
  const langLabel = document.getElementById('langLabel');
  if (langLabel) langLabel.textContent = t('controls.langLabel');

  // Translate textContent elements
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = t(key);
    if (value !== undefined) {
      // Preserve child icon if button contains <span>
      const spanChild = el.querySelector(':scope > span:not(.pill-accent):not(.pulse-dot)');
      if (spanChild && el.classList.contains('btn')) {
        spanChild.textContent = value;
      } else {
        el.textContent = value;
      }
    }
  });

  // Translate placeholders, aria-labels, and alt attributes
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
  });

  // Re-render dynamic components in the selected language
  renderSkills();
  renderProjects();
  renderPackages();

  if (state.activeModalProjectId) {
    openProjectModal(state.activeModalProjectId, false);
  }
}

/* ----------------------------------------------------------------------------
 * 7. DYNAMIC SECTION RENDERERS
 * -------------------------------------------------------------------------- */
function renderSkills() {
  const container = document.getElementById('skillsGrid');
  if (!container) return;

  container.innerHTML = PORTFOLIO_DATA.skills
    .map((cat) => {
      const dotsMarkup = (count) =>
        Array.from({ length: 4 }, (_, i) => `<span class="level-dot ${i < count ? 'filled' : ''}" aria-hidden="true"></span>`).join('');

      const rows = cat.items
        .map(
          (skill) => `
          <div class="skill-row">
            <span class="skill-name">${escapeHtml(localize(skill.name))}</span>
            <div class="skill-meta">
              <span class="skill-level-label">${escapeHtml(localize(skill.level))}</span>
              <span class="level-dots" aria-hidden="true">${dotsMarkup(skill.dots)}</span>
            </div>
          </div>`
        )
        .join('');

      return `
        <article class="skill-category-card ${cat.primary ? 'skill-category-card--primary' : ''}">
          <div class="skill-cat-header">
            <h3 class="skill-cat-title">${escapeHtml(localize(cat.title))}</h3>
            <span class="skill-cat-badge skill-cat-badge--${cat.badgeTone}">${escapeHtml(localize(cat.badge))}</span>
          </div>
          <div class="skill-items-list">${rows}</div>
        </article>`;
    })
    .join('');
}

function renderProjects() {
  const container = document.getElementById('projectsContainer');
  if (!container) return;

  const categories = [
    { key: 'ai', indicator: 'ai', title: t('disciplines.ai') },
    { key: 'data', indicator: 'data', title: t('disciplines.data') },
    { key: 'uiux', indicator: 'uiux', title: t('disciplines.uiux') }
  ];

  container.innerHTML = categories
    .map((cat) => {
      const items = PORTFOLIO_DATA.projects.filter((p) => p.category === cat.key);
      const isHidden = state.projectFilter !== 'all' && state.projectFilter !== cat.key;

      const cardsHtml = items
        .map((project) => {
          const tagsHtml = project.tools.map((tool) => `<li class="tag">${escapeHtml(tool)}</li>`).join('');
          const githubHref = project.githubUrl || '#';
          const demoHref = project.demoUrl || '#';

          return `
            <article class="project-card project-card--${project.category} card">
              <div class="project-thumb">
                <img src="${escapeHtml(project.image)}" alt="${escapeHtml(localize(project.title))}" loading="lazy" />
              </div>
              <div class="project-body">
                <h4 class="project-title">${escapeHtml(localize(project.title))}</h4>
                <p class="project-desc">${escapeHtml(localize(project.description))}</p>
                <ul class="tag-list">${tagsHtml}</ul>
                <div class="project-footer">
                  <button type="button" class="btn btn-primary btn-sm view-project-btn" data-project-id="${project.id}">
                    ${escapeHtml(t('common.viewProject'))}
                  </button>
                  <div class="project-links">
                    <a
                      href="${escapeHtml(githubHref)}"
                      class="project-icon-link ${project.githubUrl ? '' : 'is-placeholder-link'}"
                      ${project.githubUrl ? 'target="_blank" rel="noopener noreferrer"' : ''}
                      aria-label="${escapeHtml(t('common.github'))}"
                      title="${escapeHtml(t('common.github'))}"
                    >
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M9 19c-4 1.2-4-2-5.5-2.5m11 4.5v-3.5c0-1 .3-1.8.8-2.2 2.7-.3 5.5-1.3 5.5-6a4.7 4.7 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C7.8 3.6 6.8 3.9 6.8 3.9a4.3 4.3 0 0 0-.1 3.2A4.7 4.7 0 0 0 5.4 10.3c0 4.7 2.8 5.7 5.5 6 .5.4.8 1.2.8 2.2V21" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                      <span>GitHub</span>
                    </a>
                    <a
                      href="${escapeHtml(demoHref)}"
                      class="project-icon-link ${project.demoUrl ? '' : 'is-placeholder-link'}"
                      ${project.demoUrl ? 'target="_blank" rel="noopener noreferrer"' : ''}
                      aria-label="${escapeHtml(t('common.demo'))}"
                      title="${escapeHtml(t('common.demo'))}"
                    >
                      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M14 4h6v6M10 14L20 4M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                      </svg>
                      <span>Demo</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>`;
        })
        .join('');

      return `
        <section class="project-subsection" data-subsection="${cat.key}" ${isHidden ? 'hidden' : ''}>
          <div class="subsection-header">
            <div class="subsection-title-wrap">
              <span class="subsection-indicator subsection-indicator--${cat.indicator}" aria-hidden="true"></span>
              <h3 class="subsection-title">${escapeHtml(cat.title)}</h3>
            </div>
            <span class="subsection-tag">${escapeHtml(t('projects.subsectionTagEditable'))}</span>
          </div>
          <div class="projects-grid">${cardsHtml}</div>
        </section>`;
    })
    .join('');

  // Bind project buttons & placeholder link notices
  container.querySelectorAll('.view-project-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-project-id'), true));
  });

  container.querySelectorAll('.is-placeholder-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      showToast(t('toasts.linkNotSet'));
    });
  });
}

function renderPackages() {
  const container = document.getElementById('packagesContainer');
  if (!container) return;

  const groupKeys = ['ai', 'data', 'uiux'];
  const checkIcon = `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  container.innerHTML = groupKeys
    .map((key) => {
      const group = PORTFOLIO_DATA.packages[key];
      const isHidden = state.packageFilter !== 'all' && state.packageFilter !== key;

      const cardsHtml = group.cards
        .map((pkg) => {
          const featuresHtml = pkg.features
            .map((feat) => `<li>${checkIcon}<span>${escapeHtml(localize(feat))}</span></li>`)
            .join('');

          return `
            <article class="package-card card ${pkg.featured ? 'package-card--featured' : ''}">
              <div class="package-head">
                <h4 class="package-name">${escapeHtml(localize(pkg.name))}</h4>
                <span class="package-tier-badge">${escapeHtml(localize(pkg.tier))}</span>
              </div>
              <div class="package-price">${escapeHtml(localize(pkg.price))}</div>
              <p class="package-desc">${escapeHtml(localize(pkg.description))}</p>
              <ul class="package-features">${featuresHtml}</ul>
              <div class="package-delivery">
                <span>${escapeHtml(t('packages.deliveryLabel'))}</span>
                <strong>${escapeHtml(localize(pkg.delivery))}</strong>
              </div>
              <button
                type="button"
                class="btn ${pkg.featured ? 'btn-primary' : 'btn-outline-dark'} package-cta-btn"
                data-package-name="${escapeHtml(localize(pkg.name))}"
              >
                ${escapeHtml(t('common.requestPackage'))}
              </button>
            </article>`;
        })
        .join('');

      return `
        <div class="package-group" data-package-group="${key}" ${isHidden ? 'hidden' : ''}>
          <div class="package-group-header">
            <h3 class="package-group-title">
              <span class="subsection-indicator subsection-indicator--${key}" aria-hidden="true"></span>
              <span>${escapeHtml(localize(group.title))}</span>
            </h3>
          </div>
          <div class="packages-grid">${cardsHtml}</div>
        </div>`;
    })
    .join('');

  container.querySelectorAll('.package-cta-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkgName = btn.getAttribute('data-package-name');
      prefillContactSubject(`${t('packages.inquiryPrefix')}${pkgName}`);
    });
  });
}

/* ----------------------------------------------------------------------------
 * 8. PROJECT CASE STUDY MODAL
 * -------------------------------------------------------------------------- */
function openProjectModal(projectId, saveFocus = true) {
  const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
  const modal = document.getElementById('projectModal');
  if (!project || !modal) return;

  if (saveFocus) state.lastFocusedElement = document.activeElement;
  state.activeModalProjectId = projectId;

  const img = document.getElementById('modalProjectImg');
  const badge = document.getElementById('modalCategoryBadge');
  const title = document.getElementById('modalProjectTitle');
  const desc = document.getElementById('modalProjectDesc');
  const caseStudy = document.getElementById('modalCaseStudy');
  const toolsList = document.getElementById('modalToolsList');
  const linksWrap = document.getElementById('modalLinks');

  img.src = project.image;
  img.alt = localize(project.title);
  badge.textContent = t(`disciplines.${project.category}`);
  title.textContent = localize(project.title);
  desc.textContent = localize(project.description);

  caseStudy.innerHTML = `
    <div class="case-block">
      <h4>${escapeHtml(t('projects.caseStudyProblem'))}</h4>
      <p>${escapeHtml(localize(project.caseStudy.problem))}</p>
    </div>
    <div class="case-block">
      <h4>${escapeHtml(t('projects.caseStudyApproach'))}</h4>
      <p>${escapeHtml(localize(project.caseStudy.approach))}</p>
    </div>
    <div class="case-block">
      <h4>${escapeHtml(t('projects.caseStudyOutcome'))}</h4>
      <p>${escapeHtml(localize(project.caseStudy.outcome))}</p>
    </div>`;

  toolsList.innerHTML = project.tools.map((tool) => `<li class="tag">${escapeHtml(tool)}</li>`).join('');

  const githubAction = project.githubUrl
    ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark btn-sm">GitHub</a>`
    : `<button type="button" class="btn btn-outline-dark btn-sm modal-placeholder-btn">${escapeHtml(t('common.github'))}</button>`;

  const demoAction = project.demoUrl
    ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Demo</a>`
    : `<button type="button" class="btn btn-primary btn-sm modal-placeholder-btn">${escapeHtml(t('common.demo'))}</button>`;

  linksWrap.innerHTML = `${demoAction}${githubAction}`;
  linksWrap.querySelectorAll('.modal-placeholder-btn').forEach((btn) => {
    btn.addEventListener('click', () => showToast(t('modal.placeholderLinkNote')));
  });

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('modalCloseBtn')?.focus();
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = '';
  state.activeModalProjectId = null;
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
    state.lastFocusedElement.focus();
  }
}

/* ----------------------------------------------------------------------------
 * 9. CONTACT CHANNELS, PREFILL & HONEST FORM SUBMISSION
 * -------------------------------------------------------------------------- */
function initContactConfig() {
  const emailLink = document.getElementById('contactEmailLink');
  const linkedinLink = document.getElementById('contactLinkedinLink');
  const githubLink = document.getElementById('contactGithubLink');

  if (emailLink) {
    emailLink.href = `mailto:${PORTFOLIO_CONFIG.email}`;
    emailLink.textContent = `[${PORTFOLIO_CONFIG.email} — Editable]`;
  }

  if (linkedinLink) {
    linkedinLink.textContent = PORTFOLIO_CONFIG.linkedinDisplay;
    if (PORTFOLIO_CONFIG.linkedinUrl) {
      linkedinLink.href = PORTFOLIO_CONFIG.linkedinUrl;
    } else {
      linkedinLink.removeAttribute('target');
      linkedinLink.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(t('toasts.linkNotSet'));
      });
    }
  }

  if (githubLink) {
    githubLink.textContent = PORTFOLIO_CONFIG.githubDisplay;
    if (PORTFOLIO_CONFIG.githubUrl) {
      githubLink.href = PORTFOLIO_CONFIG.githubUrl;
    } else {
      githubLink.removeAttribute('target');
      githubLink.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(t('toasts.linkNotSet'));
      });
    }
  }
}

function prefillContactSubject(subjectText) {
  const subjectInput = document.getElementById('contactSubject');
  const contactSection = document.getElementById('contact');
  if (subjectInput) {
    subjectInput.value = subjectText;
  }
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: 'smooth' });
  }
  setTimeout(() => subjectInput?.focus({ preventScroll: true }), 450);
  showToast(t('toasts.subjectPrefilled'));
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nameEl = document.getElementById('contactName');
  const emailEl = document.getElementById('contactEmail');
  const subjectEl = document.getElementById('contactSubject');
  const messageEl = document.getElementById('contactMessage');
  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('contactSubmitBtn');

  const setFieldError = (input, errId, msg) => {
    const errSpan = document.getElementById(errId);
    if (msg) {
      input.setAttribute('aria-invalid', 'true');
      if (errSpan) errSpan.textContent = msg;
      return false;
    }
    input.removeAttribute('aria-invalid');
    if (errSpan) errSpan.textContent = '';
    return true;
  };

  const validateAll = () => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const okName = setFieldError(nameEl, 'errorName', nameEl.value.trim().length < 2 ? t('contact.form.errName') : '');
    const okEmail = setFieldError(emailEl, 'errorEmail', !emailPattern.test(emailEl.value.trim()) ? t('contact.form.errEmail') : '');
    const okSubject = setFieldError(subjectEl, 'errorSubject', subjectEl.value.trim().length < 2 ? t('contact.form.errSubject') : '');
    const okMsg = setFieldError(messageEl, 'errorMessage', messageEl.value.trim().length < 10 ? t('contact.form.errMessage') : '');
    return okName && okEmail && okSubject && okMsg;
  };

  [nameEl, emailEl, subjectEl, messageEl].forEach((input) => {
    input.addEventListener('input', () => {
      if (input.getAttribute('aria-invalid') === 'true') validateAll();
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    statusEl.hidden = true;

    if (!validateAll()) return;

    const payload = {
      name: nameEl.value.trim(),
      email: emailEl.value.trim(),
      subject: subjectEl.value.trim(),
      message: messageEl.value.trim()
    };

    // Never pretend the message was delivered when no backend endpoint is configured
    if (!PORTFOLIO_CONFIG.contactEndpoint) {
      const mailtoSubject = encodeURIComponent(payload.subject);
      const mailtoBody = encodeURIComponent(`From: ${payload.name} (${payload.email})\n\n${payload.message}`);
      const mailtoHref = `mailto:${PORTFOLIO_CONFIG.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

      statusEl.className = 'form-status form-status--info';
      statusEl.innerHTML = `
        <strong>${escapeHtml(t('contact.form.noBackendTitle'))}</strong>
        <span>${escapeHtml(t('contact.form.noBackendBody'))}</span>
        <div class="form-fallback-actions">
          <a href="${mailtoHref}" class="btn btn-primary btn-sm">${escapeHtml(t('contact.form.openMailtoBtn'))}</a>
          <button type="button" class="btn btn-outline-dark btn-sm" id="copyDraftBtn">${escapeHtml(t('contact.form.copyDraftBtn'))}</button>
        </div>`;
      statusEl.hidden = false;

      document.getElementById('copyDraftBtn')?.addEventListener('click', async () => {
        const draft = `Subject: ${payload.subject}\nFrom: ${payload.name} <${payload.email}>\n\n${payload.message}`;
        try {
          await navigator.clipboard.writeText(draft);
          showToast(t('toasts.draftCopied'));
        } catch {
          showToast(t('toasts.draftCopied'));
        }
      });
      return;
    }

    // Real backend / Formspree submission path when PORTFOLIO_CONFIG.contactEndpoint is set
    submitBtn.disabled = true;
    submitBtn.textContent = t('contact.form.sendingBtn');

    try {
      const response = await fetch(PORTFOLIO_CONFIG.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) throw new Error('Request failed');

      statusEl.className = 'form-status form-status--success';
      statusEl.textContent = t('contact.form.sendSuccess');
      statusEl.hidden = false;
      form.reset();
    } catch {
      statusEl.className = 'form-status form-status--error';
      statusEl.textContent = t('contact.form.sendError');
      statusEl.hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t('contact.form.submitBtn');
    }
  });
}

/* ----------------------------------------------------------------------------
 * 10. NAVIGATION, SCROLL SPY & REVEAL ANIMATIONS
 * -------------------------------------------------------------------------- */
function initNavigation() {
  const header = document.getElementById('siteHeader');
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const allNavLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

  const toggleDrawer = (open) => {
    const isOpen = open !== undefined ? open : mobileDrawer.hidden;
    mobileDrawer.hidden = !isOpen;
    mobileBtn.setAttribute('aria-expanded', String(isOpen));
  };

  mobileBtn?.addEventListener('click', () => toggleDrawer());

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  window.addEventListener(
    'scroll',
    () => {
      header?.classList.toggle('scrolled', window.scrollY > 18);
    },
    { passive: true }
  );

  // Active section indicator via IntersectionObserver
  const sections = document.querySelectorAll('main > section[id]');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id;
        allNavLinks.forEach((link) => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${activeId}`);
        });
      });
    },
    { rootMargin: '-38% 0px -52% 0px', threshold: 0 }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));
}

function initScrollReveals() {
  const targets = document.querySelectorAll('.reveal');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* ----------------------------------------------------------------------------
 * 11. HERO NEURAL NETWORK CANVAS ANIMATION
 * -------------------------------------------------------------------------- */
function initNeuralCanvas() {
  const canvas = document.getElementById('neuralCanvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let nodes = [];
  let animationId = null;

  const palette = ['#9DBEB8', '#FF8882', '#FFC2B4'];

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(38, Math.max(18, Math.floor((width * height) / 26000)));
    nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: idx % 5 === 0 ? 3.2 : 2.1,
      color: palette[idx % palette.length]
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;

      if (a.x < 0 || a.x > width) a.vx *= -1;
      if (a.y < 0 || a.y > height) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          const alpha = (1 - dist / 145) * 0.25;
          ctx.strokeStyle = `rgba(157, 190, 184, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.color;
      ctx.globalAlpha = 0.78;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    animationId = requestAnimationFrame(draw);
  };

  resize();
  draw();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    } else if (!document.hidden && !animationId) {
      draw();
    }
  });
}

/* ----------------------------------------------------------------------------
 * 12. BOOTSTRAP & EVENT WIRING
 * -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  applyLanguage(state.lang);

  // Theme & Language Toggles
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLanguage(state.lang === 'en' ? 'ar' : 'en');
  });

  // Project discipline filters
  document.querySelectorAll('[data-project-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.projectFilter = btn.getAttribute('data-project-filter');
      document.querySelectorAll('[data-project-filter]').forEach((b) => b.classList.toggle('active', b === btn));
      renderProjects();
    });
  });

  // Service package discipline tabs
  document.querySelectorAll('[data-package-filter]').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.packageFilter = tab.getAttribute('data-package-filter');
      document.querySelectorAll('[data-package-filter]').forEach((el) => {
        const active = el === tab;
        el.classList.toggle('active', active);
        el.setAttribute('aria-selected', String(active));
      });
      renderPackages();
    });
  });

  // Service inquire buttons -> prefill contact form
  document.querySelectorAll('.service-inquire-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-inquiry-key');
      prefillContactSubject(`${t('services.inquiryPrefix')}${t(key)}`);
    });
  });

  // Copy email & CV toast
  document.getElementById('copyEmailBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.email);
      showToast(t('toasts.emailCopied'));
    } catch {
      showToast(PORTFOLIO_CONFIG.email);
    }
  });

  document.querySelectorAll('.cv-download-trigger').forEach((link) => {
    link.addEventListener('click', () => showToast(t('toasts.cvNotice')));
  });

  // Modal close handlers
  document.getElementById('modalCloseBtn')?.addEventListener('click', closeProjectModal);
  document.getElementById('projectModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'projectModal') closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  initContactConfig();
  initContactForm();
  initNavigation();
  initScrollReveals();
  initNeuralCanvas();
});

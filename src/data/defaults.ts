import { CertificateItem, ContactProfile, ProjectItem } from '../types/portfolio';
import abdo from "../assets/images/abdo.png";
export const COVER_IMAGES: Record<Exclude<NonNullable<ProjectItem['coverPreset']>, 'obsidian'>, string> = {
  cyber: '/src/assets/images/project_cybersecurity_noir_1798228275562.jpg',
  ai: '/src/assets/images/project_ai_systems_1798228275367.jpg',
  mobile: '/src/assets/images/project_mobile_flutter_1798228276476.jpg',
  hardware: '/src/assets/images/project_hardware_lab_1798228274987.jpg',
  
};

export const HERO_VISUAL_IMAGE = '/src/assets/images/project_ai_systems_1798228275367.jpg';

export interface SkillGroup {
  id: string;
  index: string;
  filterGroup: 'engineering' | 'security_ai' | 'leadership';
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'cybersecurity',
    index: '01',
    filterGroup: 'security_ai',
    titleEn: 'Cybersecurity',
    titleAr: 'الأمن السيبراني',
    summaryEn:
      'Threat modeling, vulnerability assessment, web application hardening, network defense, and security-first architecture.',
    summaryAr:
      'تحليل التهديدات، تقييم الثغرات، تأمين تطبيقات الويب، حماية الشبكات، وبناء أنظمة تعتمد على الأمان منذ التصميم.',
    items: ['AppSec', 'Network Defense', 'Hardening', 'OWASP', 'Penetration Testing', 'Auth Systems'],
  },
  {
    id: 'ai',
    index: '02',
    filterGroup: 'security_ai',
    titleEn: 'Artificial Intelligence',
    titleAr: 'الذكاء الاصطناعي',
    summaryEn:
      'Applied machine learning workflows, intelligent automation, Python model integration, and data-driven decision pipelines.',
    summaryAr:
      'تطبيقات تعلم الآلة العملية، الأتمتة الذكية، دمج النماذج بلغة بايثون، وبناء مسارات عمل تعتمد على البيانات.',
    items: ['Machine Learning', 'Python AI', 'Data Pipelines', 'Automation', 'Prompt Engineering'],
  },
  {
    id: 'web-frontend',
    index: '03',
    filterGroup: 'engineering',
    titleEn: 'Frontend Engineering',
    titleAr: 'تطوير الواجهات الأمامية',
    summaryEn:
      'Responsive, high-performance interfaces engineered with semantic structure, smooth motion systems, and crisp accessibility.',
    summaryAr:
      'واجهات سريعة ومتجاوبة مبنية بهيكلة احترافية، حركات سلسة، وتجربة مستخدم عالية الدقة على جميع الشاشات.',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Bootstrap'],
  },
  {
    id: 'web-backend',
    index: '04',
    filterGroup: 'engineering',
    titleEn: 'Backend & Databases',
    titleAr: 'تطوير الخلفية وقواعد البيانات',
    summaryEn:
      'Scalable REST APIs, relational data modeling, custom CMS ecosystems, and production deployment across modern stacks.',
    summaryAr:
      'بناء واجهات برمجية قوية، تصميم قواعد البيانات العلائقية، أنظمة إدارة المحتوى، ونشر الأنظمة بكفاءة عالية.',
    items: ['Node.js', 'Python Flask', 'PHP Laravel', 'WordPress', 'SQL'],
  },
  {
    id: 'mobile',
    index: '05',
    filterGroup: 'engineering',
    titleEn: 'Mobile App Development',
    titleAr: 'تطوير تطبيقات الموبايل',
    summaryEn:
      'Cross-platform Android and iOS applications engineered with Flutter for fluid frame rates and cohesive native ergonomics.',
    summaryAr:
      'تطوير تطبيقات أندرويد وiOS متعددة المنصات باستخدام Flutter بأداء سلس وتجربة استخدام متقنة.',
    items: ['Flutter', 'Dart', 'Cross-Platform UI', 'State Management', 'API Integration'],
  },
  {
    id: 'hardware',
    index: '06',
    filterGroup: 'leadership',
    titleEn: 'Computer Hardware & Maintenance',
    titleAr: 'صيانة جميع أنواع الحواسيب',
    summaryEn:
      'Board-level diagnostics, thermal optimization, upgrades, OS recovery, and full hardware servicing for desktops, laptops, and workstations.',
    summaryAr:
      'تشخيص الأعطال بدقة، تحسين التبريد، الترقية، استعادة الأنظمة، والصيانة الشاملة لأجهزة سطح المكتب واللابتوب ومحطات العمل.',
    items: ['Diagnostics', 'Laptops & Desktops', 'Workstations', 'Thermal & Power', 'OS & BIOS'],
  },
  {
    id: 'lecturer',
    index: '07',
    filterGroup: 'leadership',
    titleEn: 'Computer Science Lecturer',
    titleAr: 'محاضر علوم حاسب',
    summaryEn:
      'Structuring clear curricula in programming fundamentals, algorithms, databases, web development, and software engineering practice.',
    summaryAr:
      'إعداد وتقديم مناهج عملية في أساسيات البرمجة، الخوارزميات، قواعد البيانات، تطوير الويب، وهندسة البرمجيات.',
    items: ['Curriculum Design', 'Algorithms', 'Mentorship', 'Technical Workshops', 'CS Foundations'],
  },
  {
    id: 'entrepreneur-writer',
    index: '08',
    filterGroup: 'leadership',
    titleEn: 'Entrepreneurship & Writing',
    titleAr: 'ريادة الأعمال والكتابة',
    summaryEn:
      'Turning technical insight into viable digital products while authoring essays, technical documentation, and structured thought leadership.',
    summaryAr:
      'تحويل المعرفة التقنية إلى منتجات رقمية ناجحة، وكتابة المقالات التقنية والأبحاث والأفكار المنظمة بأسلوب مؤثر.',
    items: ['Product Strategy', 'Venture Building', 'Technical Writing', 'Essays', 'Brand Narrative'],
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-cyber-audit',
    title: 'Aegis Security Audit Platform',
    titleAr: 'منصة تدقيق أمني للويب والشبكات',
    category: 'security',
    year: '2026',
    summary:
      'Add your live link and repository for your cybersecurity dashboard, vulnerability scanner, or hardening toolkit.',
    summaryAr:
      'مساحة مخصصة لإضافة رابط مشروعك في الأمن السيبراني أو أداة فحص الثغرات أو تأمين الأنظمة.',
    stack: ['Cybersecurity', 'Python Flask', 'SQL', 'React'],
    liveUrl: '',
    repoUrl: '',
    coverPreset: 'cyber',
    featured: true,
  },
  {
    id: 'proj-ai-workspace',
    title: 'Neural Workflow Studio',
    titleAr: 'منصة أتمتة وأدوات ذكاء اصطناعي',
    category: 'ai',
    year: '2026',
    summary:
      'Showcase your AI web platform, intelligent assistant, or data analysis tool with live preview and source links.',
    summaryAr:
      'أضف رابط تطبيق الذكاء الاصطناعي أو أداة تحليل البيانات الخاصة بك مع وصف مختصر وتقنيات التنفيذ.',
    stack: ['Artificial Intelligence', 'Next.js', 'Node.js', 'Python'],
    liveUrl: '',
    repoUrl: '',
    coverPreset: 'ai',
  },
  {
    id: 'proj-flutter-suite',
    title: 'Cross-Platform Flutter Suite',
    titleAr: 'تطبيق موبايل متعدد المنصات بفلاتر',
    category: 'mobile',
    year: '2025',
    summary:
      'Link your Google Play, App Store, or GitHub release for mobile applications crafted with Flutter and clean REST backends.',
    summaryAr:
      'أضف رابط تطبيق الموبايل على المتجر أو المستودع البرمجي لتطبيقاتك المبنية بـ Flutter.',
    stack: ['Flutter', 'PHP Laravel', 'SQL', 'REST API'],
    liveUrl: '',
    repoUrl: '',
    coverPreset: 'mobile',
  },
  {
    id: 'proj-hardware-web',
    title: 'Hardware Diagnostics & Full-Stack Portal',
    titleAr: 'بوابة صيانة الحواسيب وإدارة الأنظمة',
    category: 'hardware',
    year: '2025',
    summary:
      'Document computer maintenance workflows, custom workstation builds, or WordPress & Laravel client systems.',
    summaryAr:
      'وثّق أعمال صيانة جميع أنواع الحواسيب أو منصات إدارة العملاء المبنية بـ WordPress وLaravel.',
    stack: ['Hardware', 'WordPress', 'Bootstrap', 'SQL'],
    liveUrl: '',
    repoUrl: '',
    coverPreset: 'hardware',
  },
];

export const DEFAULT_CERTIFICATES: CertificateItem[] = [];

export const DEFAULT_CONTACT: ContactProfile = {
  email: 'abdelwahabhagag3@gmail.com',
  phone: '+201286865533',
  locationEn: 'Available Worldwide · Remote & On-site',
  locationAr: 'متاح للعمل عالمياً · عن بُعد وحضورياً',
  githubUrl: '',
  linkedinUrl: '',
  xUrl: '',
  websiteUrl: '',
};

export const UI_COPY = {
  en: {
    brand: abdo,
    nav: {
      skills: 'Skills',
      projects: 'Projects',
      credentials: 'Credentials',
      about: 'Disciplines',
      contact: 'Contact',
    },
    ctaHeader: 'Get in Touch',
    hero: {
      kicker: 'Software Engineer · Cybersecurity Architect',
      title: 'Abdelwahab Hagag',
      roleLine: 'Full-Stack Engineering · Security · AI · Flutter',
      subtitle:
        'I engineer resilient web and mobile software, harden digital infrastructure against real threats, build applied AI systems, lecture in computer science, service precision hardware, and write with clarity.',
      primaryCta: 'Explore Projects',
      secondaryCta: 'Add Links & Certs',
      disciplinesLine:
        'Cybersecurity · AI · HTML/CSS/JS · React · Next.js · Node.js · Flask · Laravel · WordPress · SQL · Flutter',
      toggleDark: 'Dark',
      toggleLight: 'Light',
      stats: [
        { value: '08', label: 'Core Disciplines' },
        { value: '12+', label: 'Languages & Frameworks' },
        { value: 'Full', label: 'Hardware Diagnostics Lab' },
        { value: '360°', label: 'Lecturer · Founder · Writer' },
      ],
    },
    marquee:
      'Cybersecurity · Artificial Intelligence · Full-Stack Web · Flutter Mobile · CS Lecturer · Hardware Engineering · Entrepreneurship · Writing',
    skills: {
      index: '01. Technical Arsenal',
      title: 'Capabilities built across software, security, and hardware',
      lead: 'From hardening backend APIs and shipping Flutter mobile apps to teaching computer science and servicing workstations.',
      tabs: {
        all: 'All Skills',
        engineering: 'Web & Mobile',
        security_ai: 'Security & AI',
        leadership: 'Lab & Leadership',
      },
    },
    projects: {
      index: '02. Selected Work',
      title: 'Projects & live links',
      lead: 'Every card can be edited directly with your own live demo URL, repository link, cover image, and project notes — saved right in your browser.',
      addBtn: 'Add Project',
      exportBtn: 'Backup JSON',
      importBtn: 'Import JSON',
      tabs: {
        all: 'All',
        web: 'Web',
        security: 'Security',
        ai: 'AI',
        mobile: 'Mobile',
        hardware: 'Hardware',
        writing: 'Writing',
      },
      empty: 'No projects match this filter yet.',
      liveLink: 'Live Link',
      repoLink: 'Source Code',
      // linkPending: 'Click edit to attach live link',
      edit: 'Edit',
      delete: 'Delete',
      viewDetails: 'Details',
    },
    certs: {
      index: '03. Credentials',
      title: 'Certificates & verified achievements',
      lead: 'Upload certificate images from your device or paste verification links to build a clean, high-resolution credentials gallery.',
      addBtn: 'Add Certificate',
      emptySlots: [
        {
          domain: 'security' as const,
          label: '01. Cybersecurity',
          hint: 'Attach security, networking, or ethical hacking certificates',
        },
        {
          domain: 'ai' as const,
          label: '02. Artificial Intelligence',
          hint: 'Add AI, machine learning, or Python specialization credentials',
        },
        {
          domain: 'academic' as const,
          label: '03. CS & Engineering',
          hint: 'Add lecturing, full-stack, Flutter, or hardware certifications',
        },
      ],
      verifyLink: 'Verify Credential',
      credentialId: 'Credential ID',
      uploadHint: 'Click to upload certificate image (PNG/JPG/WebP)',
    },
    disciplines: {
      index: '04. Beyond Code',
      title: 'Teaching, venture building, and the written word',
      lead: 'Engineering is strongest when paired with clear communication, hardware mastery, and entrepreneurial execution.',
      cards: [
        {
          num: '01',
          title: 'CS Lecturer',
          meta: 'Education · Mentorship',
          body: 'Breaking down algorithms, databases, full-stack architecture, and cybersecurity into structured, hands-on lectures that turn learners into confident builders.',
        },
        {
          num: '02',
          title: 'Entrepreneur',
          meta: 'Strategy · Execution',
          body: 'Translating technical capabilities into sustainable digital products, service studios, and practical solutions built for real-world markets.',
        },
        {
          num: '03',
          title: 'Writer',
          meta: 'Essays · Documentation',
          body: 'Crafting sharp technical guides, reflective essays, and clear editorial narratives that bridge complex computing ideas and everyday readers.',
        },
      ],
    },
    contact: {
      index: '05. Contact',
      title: 'Let’s build something resilient',
      lead: 'Available for software engineering, cybersecurity consulting, AI prototyping, CS lectures, hardware servicing, and collaborative ventures.',
      // editLinks: 'Edit Contact Links',
      copyEmail: 'Copy email',
      copied: 'Copied',
      formName: 'Your Name',
      formEmail: 'Email Address',
      formSubject: 'Subject',
      formMessage: 'Message',
      sendBtn: 'Compose Email',
      sentNote: 'Opening your mail client with the prepared message.',
      directLabel: 'Direct Channels',
      notSet: 'Not added yet',
    },
    footer: {
      rights: 'Abdelwahab Hagag. All rights reserved.',
      backTop: 'Back to top',
    },
  },
  ar: {
    brand: abdo,
    nav: {
      skills: 'المهارات',
      projects: 'المشاريع',
      credentials: 'الشهادات',
      about: 'المسارات',
      contact: 'التواصل',
    },
    ctaHeader: 'تواصل معي',
    hero: {
      kicker: 'مهندس برمجيات · خبير أمن سيبراني',
      title: 'عبدالوهاب حجاج',
      roleLine: 'هندسة الويب الشاملة · الأمن السيبراني · الذكاء الاصطناعي · Flutter',
      subtitle:
        'أصمم وأطور برمجيات ويب وموبايل عالية الأداء، أؤمّن الأنظمة الرقمية ضد التهديدات، أبني حلول الذكاء الاصطناعي، أحاضر في علوم الحاسب، أعمل في صيانة جميع أنواع الحواسيب، وأكتب بأسلوب احترافي واضح.',
      primaryCta: 'استعراض المشاريع',
      secondaryCta: 'إضافة الروابط والشهادات',
      disciplinesLine:
        'الأمن السيبراني · الذكاء الاصطناعي · HTML/CSS/JS · React · Next.js · Node.js · Flask · Laravel · WordPress · SQL · Flutter',
      toggleDark: 'داكن',
      toggleLight: 'فاتح',
      stats: [
        { value: '08', label: 'تخصصات رئيسية' },
        { value: '12+', label: 'لغات وأطر عمل' },
        { value: 'شامل', label: 'صيانة جميع الحواسيب' },
        { value: '360°', label: 'محاضر · رائد أعمال · كاتب' },
      ],
    },
    marquee:
      'الأمن السيبراني · الذكاء الاصطناعي · تطوير الويب · تطبيقات Flutter · محاضر علوم حاسب · صيانة الحواسيب · ريادة الأعمال · الكتابة',
    skills: {
      index: '01. المهارات والخبرات',
      title: 'منظومة مهارات تجمع بين البرمجة والأمان والهاردوير',
      lead: 'من تأمين الخوادم وتطوير تطبيقات الويب والموبايل، إلى تدريس علوم الحاسب وصيانة أجهزة الكمبيوتر بمختلف أنواعها.',
      tabs: {
        all: 'كل المهارات',
        engineering: 'الويب والموبايل',
        security_ai: 'الأمان والذكاء الاصطناعي',
        leadership: 'الصيانة والقيادة',
      },
    },
    projects: {
      index: '02. الأعمال المختارة',
      title: 'المشاريع والروابط المباشرة',
      lead: 'يمكنك تعديل كل بطاقة مباشرة لإضافة رابط المشروع المباشر ورابط GitHub والصورة والتقنيات — وتُحفظ تلقائياً في متصفحك.',
      addBtn: 'إضافة مشروع',
      exportBtn: 'نسخة احتياطية',
      importBtn: 'استيراد بيانات',
      tabs: {
        all: 'الكل',
        web: 'ويب',
        security: 'أمن سيبراني',
        ai: 'ذكاء اصطناعي',
        mobile: 'موبايل',
        hardware: 'صيانة وهاردوير',
        writing: 'كتابة',
      },
      empty: 'لا توجد مشاريع ضمن هذا التصنيف حالياً.',
      liveLink: 'رابط المشروع',
      repoLink: 'الكود المصدري',
      linkPending: 'اضغط تعديل لإضافة الرابط',
      edit: 'تعديل',
      delete: 'حذف',
      viewDetails: 'التفاصيل',
    },
    certs: {
      index: '03. الشهادات والاعتمادات',
      title: 'معرض الشهادات الموثقة',
      lead: 'ارفع صور شهاداتك من جهازك أو أضف روابط التحقق لبناء معرض شهادات أنيق وعالي الوضوح.',
      addBtn: 'إضافة شهادة',
      emptySlots: [
        {
          domain: 'security' as const,
          label: '01. الأمن السيبراني',
          hint: 'أضف شهادات الأمن السيبراني والشبكات واختبار الاختراق',
        },
        {
          domain: 'ai' as const,
          label: '02. الذكاء الاصطناعي',
          hint: 'أضف شهادات الذكاء الاصطناعي وتعلم الآلة وبايثون',
        },
        {
          domain: 'academic' as const,
          label: '03. علوم الحاسب والهندسة',
          hint: 'أضف شهادات التدريس أو الويب أو Flutter أو الصيانة',
        },
      ],
      verifyLink: 'التحقق من الشهادة',
      credentialId: 'رقم الشهادة',
      uploadHint: 'اضغط لرفع صورة الشهادة (PNG / JPG / WebP)',
    },
    disciplines: {
      index: '04. ما وراء الكود',
      title: 'التعليم، ريادة الأعمال، وصناعة المحتوى المكتوب',
      lead: 'تكتمل قوة المهندس حين تقترن بقدرة حقيقية على الشرح وبناء المشاريع والكتابة الواضحة.',
      cards: [
        {
          num: '01',
          title: 'محاضر علوم حاسب',
          meta: 'تعليم · توجيه',
          body: 'تبسيط الخوارزميات وقواعد البيانات وتطوير الأنظمة والأمن السيبراني في محاضرات عملية تصنع مبرمجين محترفين.',
        },
        {
          num: '02',
          title: 'رائد أعمال',
          meta: 'استراتيجية · تنفيذ',
          body: 'تحويل المهارات التقنية إلى منتجات وخدمات رقمية قابلة للنمو وتحل مشكلات حقيقية في السوق.',
        },
        {
          num: '03',
          title: 'كاتب',
          meta: 'مقالات · توثيق تقني',
          body: 'كتابة مقالات تقنية وفكرية دقيقة تربط بين أعقد مفاهيم الحوسبة والقارئ بأسلوب شيق ومرتب.',
        },
      ],
    },
    contact: {
      index: '05. التواصل',
      title: 'لنصنع عملاً تقنياً استثنائياً',
      lead: 'متاح لتطوير الأنظمة والمواقع، الاستشارات الأمنية، حلول الذكاء الاصطناعي، محاضرات علوم الحاسب، صيانة الحواسيب، والشراكات التقنية.',
      editLinks: 'تعديل روابط التواصل',
      copyEmail: 'نسخ البريد',
      copied: 'تم النسخ',
      formName: 'الاسم',
      formEmail: 'البريد الإلكتروني',
      formSubject: 'الموضوع',
      formMessage: 'الرسالة',
      sendBtn: 'إرسال عبر البريد',
      sentNote: 'جارٍ فتح تطبيق البريد بالرسالة الجاهزة.',
      directLabel: 'القنوات المباشرة',
      notSet: 'لم يُضف بعد',
    },
    footer: {
      rights: 'عبدالوهاب حجاج. جميع الحقوق محفوظة.',
      backTop: 'العودة للأعلى',
    },
  },
};

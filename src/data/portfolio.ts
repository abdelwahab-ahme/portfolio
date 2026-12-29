import type {
  ProjectItem,
  CertificateItem,
  ContactProfile,
} from '../types/portfolio';

export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    "title": "مذكرتي",
    "category": "web",
    "year": "2023",
    "summary": "موقع لعرض ملفات بطريقة مرتبة للدراسة",
    "stack": [
      "html",
      "css",
      "js"
    ],
    "liveUrl": "https://abdelwahab-ahme.github.io/the-first-pyramid/opp/night.html",
    "repoUrl": "",
    "coverImage": "/images/project-1.jpg",
    "coverPreset": "cyber",
    "id": "proj-1798296755978"
  },
  {
    "title": "optiRoyale",
    "category": "web",
    "year": "2025",
    "summary": "متجر الكتروني لبيع النظارات",
    "stack": [
      "Html",
      "css",
      "js"
    ],
    "liveUrl": "https://abdelwahab-ahme.github.io/OPTIRoyale/public/index.html",
    "repoUrl": "",
    "coverImage": "/images/project-2.jpg",
    "coverPreset": "cyber",
    "id": "proj-1798296455300"
  },
  {
    "title": "smasm",
    "titleAr": "سماسم",
    "category": "web",
    "year": "2026",
    "summary": "موقع تعليمي للاطفال يقدم مرجع شامل من الاسئلة العلمية والدينية تقدم بطريقة ابداعية للاطفال",
    "summaryAr": "مساحة مخصصة لإضافة رابط مشروعك في الأمن السيبراني أو أداة فحص الثغرات أو تأمين الأنظمة.",
    "stack": [
      "Python Flask",
      "SQL",
      "React"
    ],
    "liveUrl": "https://remix-remix-smasm-1.vercel.app/",
    "repoUrl": "",
    "coverImage": "/images/project-3.jpg",
    "coverPreset": "cyber",
    "featured": true,
    "id": "proj-cyber-audit"
  },
  {
    "title": "كوافير المقص الذهبي",
    "category": "web",
    "year": "2022",
    "summary": "حجز موعد مع الحلاق لتقليل الزحام وراحة المستخدم",
    "summaryAr": "أضف رابط تطبيق الذكاء الاصطناعي أو أداة تحليل البيانات الخاصة بك مع وصف مختصر وتقنيات التنفيذ.",
    "stack": [
      "html",
      "css",
      "js"
    ],
    "liveUrl": "https://abdelwahab-ahme.github.io/barber-shop/",
    "repoUrl": "",
    "coverImage": "/images/project-4.jpg",
    "coverPreset": "ai",
    "id": "proj-ai-workspace"
  },
  {
    "id": "proj-flutter-suite",
    "title": "Cross-Platform Flutter Suite",
    "titleAr": "تطبيق موبايل متعدد المنصات بفلاتر",
    "category": "mobile",
    "year": "2025",
    "summary": "Link your Google Play, App Store, or GitHub release for mobile applications crafted with Flutter and clean REST backends.",
    "summaryAr": "أضف رابط تطبيق الموبايل على المتجر أو المستودع البرمجي لتطبيقاتك المبنية بـ Flutter.",
    "stack": [
      "Flutter",
      "PHP Laravel",
      "SQL",
      "REST API"
    ],
    "liveUrl": "",
    "repoUrl": "",
    "coverPreset": "mobile",
    "coverImage": ""
  },
  {
    "title": "ZTC Academy",
    "titleAr": "اكاديمية برمجة",
    "category": "web",
    "year": "2024",
    "summary": "اكاديمية متكامله لتعلم البرمجيات خطوة بخطوة ببنية برمجية قوية",
    "summaryAr": "وثّق أعمال صيانة جميع أنواع الحواسيب أو منصات إدارة العملاء المبنية بـ WordPress وLaravel.",
    "stack": [
      "Html",
      "Css",
      "Js",
      "nodejs",
      "nextjs",
      "Bootstrap",
      "SQL"
    ],
    "liveUrl": "https://zk-tc.vercel.app/",
    "repoUrl": "",
    "coverImage": "/images/project-6.jpg",
    "coverPreset": "hardware",
    "id": "proj-hardware-web"
  }
];

export const PORTFOLIO_CERTIFICATES: CertificateItem[] = [
  {
    "id": "cert-1798293123846",
    "title": "Web Dev",
    "issuer": "IBM",
    "date": "21-12-2023",
    "imageData": "/images/certificate-1.jpg",
    "domain": "web",
    "verifyUrl": ""
  },
  {
    "id": "cert-1798293004040",
    "title": "الابتكار وريادة الاعمال",
    "issuer": "itida & tiec",
    "date": "10-9-2026",
    "imageData": "/images/certificate-2.jpg",
    "domain": "academic",
    "verifyUrl": ""
  },
  {
    "id": "cert-1798292670025",
    "title": "اساسيات التسويق الرقمي",
    "issuer": "Google",
    "date": "14-06-2023",
    "imageData": "/images/certificate-3.jpg",
    "domain": "security",
    "verifyUrl": ""
  },
  {
    "id": "cert-1798292444623",
    "title": "AI Literacy",
    "issuer": "IBM",
    "date": "08 AUG 2026",
    "imageData": "/images/certificate-4.jpg",
    "domain": "security",
    "verifyUrl": ""
  },
  {
    "id": "cert-1798290088592",
    "title": "Building Web Applications using PHP & MYSQL",
    "issuer": "Mahara-Tech",
    "date": "22-07-2025",
    "imageData": "/images/certificate-5.jpg",
    "domain": "web",
    "verifyUrl": ""
  },
  {
    "id": "cert-1798289744737",
    "title": "Data Fundamentals",
    "issuer": "IBM",
    "date": "Jul 30, 2026",
    "imageData": "/images/certificate-6.jpg",
    "domain": "academic",
    "verifyUrl": ""
  },
  {
    "id": "cert-1798289385864",
    "title": "CS50AI",
    "issuer": "HarvardX",
    "date": "15-10-2023",
    "imageData": "/images/certificate-7.jpg",
    "domain": "academic",
    "verifyUrl": ""
  },
  {
    "id": "cert-1798289051864",
    "title": "استخدام ادوات الذكاء الاصطناعي في العمل المهني الحر",
    "issuer": "وزارة الاتصالات وتكنولوجيا المعلومات",
    "date": "16-9-2026",
    "imageData": "/images/certificate-8.jpg",
    "domain": "ai",
    "verifyUrl": ""
  },
  {
    "id": "cert-1798288799442",
    "title": "Introduction to Cybersecurity",
    "issuer": "Cisco Networking Academy",
    "date": "2026 09Aug",
    "imageData": "/images/certificate-9.jpg",
    "domain": "security",
    "verifyUrl": ""
  }
];

export const PORTFOLIO_CONTACT: ContactProfile = {
  "email": "abdelwahabhagag3@gmail.com",
  "phone": "+201286865533",
  "locationEn": "Available Worldwide · Remote & On-site",
  "locationAr": "متاح للعمل عالمياً · عن بُعد وحضورياً",
  "githubUrl": "",
  "linkedinUrl": "https://www.linkedin.com/in/abdelwahab-hagag-952a66242",
  "xUrl": "https://x.com/HagagAbdelwahab",
  "websiteUrl": "https://web.facebook.com/?_rdc=1&_rdr#"
};

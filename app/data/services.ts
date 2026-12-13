// app/data/services.ts
import type { ServiceItem, ProcessStep } from '~/types'

export const services: ServiceItem[] = [
  {
    id: 'ai-ml',
    serviceNumber: '01',
    title: {
      fa: 'هوش مصنوعی و یادگیری ماشین',
      en: 'Artificial Intelligence & Machine Learning',
    },
    description: {
      fa: 'ارائه راهکارهای پیشرفته پردازش تصویر، تحلیل داده و مدل‌های پیش‌بینی برای خودکارسازی کسب‌وکار شما.',
      en: 'Providing state-of-the-art computer vision, data analytics, and predictive models to automate workflows.',
    },
    detailedDescription: {
      fa: 'ما مدل‌های یادگیری ماشین و یادگیری عمیق را از مرحله آماده‌سازی داده تا استقرار نهایی (MLOps) در محیط عملیاتی پیاده‌سازی می‌کنیم. چه به دنبال تحلیل متن فارسی، بینایی ماشین صنعتی یا پیش‌بینی رفتار مشتریان باشید، سامانه‌های AI ویهان دقیق، قابل توضیح و آماده مقیاس‌دهی هستند.',
      en: 'We engineer custom Machine Learning and Deep Learning pipelines from data preparation to production MLOps deployment. Whether you need Persian NLP, industrial computer vision, or predictive forecasting, Vihan builds accurate, explainable, and scalable AI systems.',
    },
    icon: 'Cpu',
    color: 'blue',
    features: [
      { fa: 'پردازش زبان طبیعی (NLP)', en: 'Natural Language Processing (NLP)' },
      { fa: 'بینایی ماشین', en: 'Computer Vision' },
      { fa: 'سیستم‌های توصیه‌گر', en: 'Recommendation Systems' },
    ],
    deliverables: [
      { fa: 'مدل‌های آموزش‌دیده و بهینه‌شده برای محیط پروداکشن', en: 'Production-optimized trained ML/DL models' },
      { fa: 'سرویس API پرسرعت با FastAPI و داکر', en: 'High-throughput FastAPI & Docker inference endpoints' },
      { fa: 'پایپ‌لاین مانیتورینگ دقت و بازآموزی مدل (MLOps)', en: 'Automated MLOps monitoring & retraining pipelines' },
    ],
    relatedCategories: ['ai'],
  },
  {
    id: 'web-development',
    serviceNumber: '02',
    title: {
      fa: 'توسعه وب‌سایت‌های مدرن',
      en: 'Modern Web Development',
    },
    description: {
      fa: 'طراحی و برنامه‌نویسی سایت‌های فوق‌سریع با Nuxt 4 و معماری Microservices برای مقیاس‌پذیری نامحدود.',
      en: 'Designing and engineering ultra-fast sites with Nuxt 4 and microservices architecture for infinite scalability.',
    },
    detailedDescription: {
      fa: 'پلتفرم‌های وب ویهان با تمرکز بر سرعت بارگذاری، معماری تمیز TypeScript، سئو فنی و تجربه کاربری بی‌نقص طراحی می‌شوند. از پورتال‌های سازمانی و سامانه‌های آموزش آنلاین تا اپلیکیشن‌های SaaS پیچیده، زیرساختی پایدار و آماده رشد برای کسب‌وکار شما می‌سازیم.',
      en: 'Vihan web platforms are engineered for instant load times, clean TypeScript architecture, technical SEO, and seamless UX. From enterprise portals and LMS platforms to complex SaaS products, we deliver resilient, growth-ready web systems.',
    },
    icon: 'Globe',
    color: 'emerald',
    features: [
      { fa: 'رندرینگ SSR و ISR', en: 'SSR & ISR Rendering' },
      { fa: 'بهینه‌سازی Core Web Vitals', en: 'Core Web Vitals Optimization' },
      { fa: 'امنیت بالا', en: 'High Security' },
    ],
    deliverables: [
      { fa: 'فرانت‌اند مدرن با Nuxt 4، Vue 3 و Tailwind CSS', en: 'Modern frontend built with Nuxt 4, Vue 3 & Tailwind CSS' },
      { fa: 'بک‌اند مقیاس‌پذیر با NestJS / Node.js و REST API', en: 'Scalable NestJS / Node.js backend & RESTful APIs' },
      { fa: 'بهینه‌سازی کامل سئو، دسترسی‌پذیری و امنیت', en: 'Full technical SEO, accessibility, and security hardening' },
    ],
    relatedCategories: ['web'],
  },
  {
    id: 'mobile-pwa',
    serviceNumber: '03',
    title: {
      fa: 'اپلیکیشن‌های موبایل (PWA/Native)',
      en: 'Mobile Applications (PWA/Native)',
    },
    description: {
      fa: 'توسعه اپلیکیشن‌های چندسکویی با تجربه کاربری عالی و هماهنگی کامل با سیستم‌عامل‌های iOS و Android.',
      en: 'Cross-platform app development with exceptional user experience and full iOS & Android compatibility.',
    },
    detailedDescription: {
      fa: 'اپلیکیشن‌های موبایل و وب‌اپلیکیشن‌های پیش‌رونده (PWA) ما با تمرکز بر سرعت پاسخ‌گویی، کارکرد آفلاین و رابط کاربری روان برای هر دو پلتفرم iOS و Android توسعه داده می‌شوند تا کاربران شما در هر لحظه و با هر دستگاهی تجربه‌ای یکپارچه داشته باشند.',
      en: 'Our mobile apps and Progressive Web Apps (PWAs) are crafted for responsiveness, offline resilience, and fluid UX across iOS and Android—giving your users a consistent, fast experience on every device.',
    },
    icon: 'Smartphone',
    color: 'purple',
    features: [
      { fa: 'تجربه کاربری Native', en: 'Native User Experience' },
      { fa: 'دسترسی آفلاین', en: 'Offline Access' },
      { fa: 'Push Notifications', en: 'Push Notifications' },
    ],
    deliverables: [
      { fa: 'اپلیکیشن چندسکویی iOS / Android یا PWA', en: 'Cross-platform iOS / Android app or installable PWA' },
      { fa: 'همگام‌سازی بلادرنگ و پشتیبانی از حالت آفلاین', en: 'Real-time sync and reliable offline-first caching' },
      { fa: 'یکپارچه‌سازی کامل با درگاه پرداخت و سرویس‌های پوش', en: 'Seamless payment gateway and push notification integration' },
    ],
    relatedCategories: ['app', 'mobile'],
  },
  {
    id: 'data-bi',
    serviceNumber: '04',
    title: {
      fa: 'تحلیل داده و هوش تجاری',
      en: 'Data Analytics & Business Intelligence',
    },
    description: {
      fa: 'تبدیل داده‌های خام به داشبوردها و گزارش‌های مدیریتی برای تصمیم‌گیری‌های دقیق و سودآور.',
      en: 'Transforming raw data into executive dashboards and reports for accurate and profitable decisions.',
    },
    detailedDescription: {
      fa: 'با تجمیع داده‌های پراکنده از پایگاه‌های داده، لاگ‌های عملیاتی و سرویس‌های فروش، داشبوردهای تحلیلی زنده و گزارش‌های خودکار می‌سازیم تا مدیران بتوانند شاخص‌های کلیدی (KPI)، گلوگاه‌ها و فرصت‌های رشد را در لحظه رصد کنند.',
      en: 'By unifying fragmented data from databases, operational logs, and sales channels, we build live BI dashboards and automated reporting pipelines so decision-makers can track KPIs, bottlenecks, and growth levers in real time.',
    },
    icon: 'ChartColumn',
    color: 'amber',
    features: [
      { fa: 'مانیتورینگ زنده', en: 'Live Monitoring' },
      { fa: 'گزارش‌گیری خودکار', en: 'Automated Reporting' },
      { fa: 'یکپارچگی با پایگاه داده', en: 'Database Integration' },
    ],
    deliverables: [
      { fa: 'انبار داده و پایپ‌لاین‌های ETL خودکار', en: 'Automated ETL pipelines and unified data warehouse' },
      { fa: 'داشبوردهای تعاملی مدیریتی با فیلتر لحظه‌ای', en: 'Interactive executive dashboards with live filtering' },
      { fa: 'سیستم هشداردهی هوشمند برای تغییرات بحرانی KPI', en: 'Smart alerting for critical KPI threshold anomalies' },
    ],
    relatedCategories: ['dashboard'],
  },
  {
    id: 'iot-ot',
    serviceNumber: '05',
    title: {
      fa: 'اینترنت اشیا و سامانه‌های صنعتی (IoT / OT)',
      en: 'IoT & Industrial OT Systems',
    },
    description: {
      fa: 'طراحی، یکپارچه‌سازی و مانیتورینگ تجهیزات هوشمند، سنسورهای صنعتی و شبکه‌های عملیاتی با لینوکس نهفته و پردازش بلادرنگ.',
      en: 'Designing, integrating, and monitoring smart sensors, embedded Linux devices, and industrial OT networks with real-time telemetry.',
    },
    detailedDescription: {
      fa: 'از سطح سخت‌افزار و سیستم‌عامل لینوکس نهفته (Yocto و U-Boot) تا جمع‌آوری تله‌متری سنسورها و کنترل بلادرنگ در محیط‌های صنعتی، راهکارهای IoT و OT ویهان ارتباط پایدار، امن و کم‌تأخیر را بین تجهیزات میدانی و داشبوردهای مرکزی برقرار می‌کنند.',
      en: 'From Embedded Linux firmware (Yocto & U-Boot) to sensor telemetry ingestion and real-time industrial control, Vihan IoT & OT solutions bridge field hardware with resilient, low-latency central monitoring platforms.',
    },
    icon: 'Radio',
    color: 'cyan',
    features: [
      { fa: 'لینوکس نهفته و Yocto', en: 'Embedded Linux & Yocto' },
      { fa: 'پروتکل‌های MQTT و Modbus', en: 'MQTT & Modbus Protocols' },
      { fa: 'تله‌متری و پایش لحظه‌ای', en: 'Real-Time Telemetry' },
    ],
    deliverables: [
      { fa: 'ایمیج اختصاصی Embedded Linux با مکانیزم Fallback', en: 'Custom Embedded Linux image with resilient RootFS fallback' },
      { fa: 'گیت‌وی جمع‌آوری داده با پشتیبانی از MQTT و Modbus', en: 'Industrial data gateway supporting MQTT and Modbus protocols' },
      { fa: 'داشبورد تله‌متری زنده و کنترل از راه دور تجهیزات', en: 'Live telemetry dashboard and remote device management' },
    ],
    relatedProjectIds: ['embedded-iot-gateway', 'smart-power-grid-ids'],
  },
  {
    id: 'network-security',
    serviceNumber: '06',
    title: {
      fa: 'امنیت شبکه و زیرساخت هوشمند',
      en: 'Network & OT Security',
    },
    description: {
      fa: 'پایش ترافیک، تشخیص نفوذ و ناهنجاری با هوش مصنوعی، ایمن‌سازی شبکه‌های سازمانی، صنعتی (OT) و سامانه‌های IoMT.',
      en: 'AI-driven traffic inspection, intrusion and anomaly detection, and hardening for enterprise, industrial (OT), and IoMT networks.',
    },
    detailedDescription: {
      fa: 'زیرساخت‌های مدرن و شبکه‌های عملیاتی (OT/IoMT) نیازمند دفاع هوشمند و لحظه‌ای هستند. ما با ترکیب مهندسی شبکه، تحلیل رفتار ترافیک و مدل‌های یادگیری عمیق، سامانه‌های تشخیص نفوذ (IDS)، فایروال و پایش امنیتی ۲۴/۷ را متناسب با زیرساخت شما پیاده‌سازی می‌کنیم.',
      en: 'Modern enterprise and industrial (OT/IoMT) networks require proactive, real-time defense. We combine network engineering, traffic behavior analysis, and deep learning to deploy custom Intrusion Detection Systems (IDS) and 24/7 security monitoring.',
    },
    icon: 'ShieldCheck',
    color: 'indigo',
    features: [
      { fa: 'تشخیص نفوذ مبتنی بر AI', en: 'AI Intrusion Detection' },
      { fa: 'امن‌سازی شبکه‌های OT و IoMT', en: 'OT & IoMT Hardening' },
      { fa: 'تحلیل لاگ و پایش ۲۴/۷', en: '24/7 Traffic Analysis' },
    ],
    deliverables: [
      { fa: 'سامانه تشخیص نفوذ و ناهنجاری مبتنی بر هوش مصنوعی', en: 'AI-powered Intrusion & Anomaly Detection System (IDS)' },
      { fa: 'معماری امن‌سازی و جداسازی شبکه‌های IT/OT', en: 'IT/OT network segmentation and MikroTik/firewall hardening' },
      { fa: 'تجمیع لاگ‌ها و داشبورد پایش حوادث امنیتی', en: 'Centralized log correlation and real-time security dashboard' },
    ],
    relatedProjectIds: ['smart-power-grid-ids', 'iomt-zero-trust-monitor'],
  },
]

export const processSteps: ProcessStep[] = [
  {
    step: '۰۱',
    title: { fa: 'مشاوره و نیازسنجی', en: 'Consultation & Discovery' },
    description: {
      fa: 'بررسی دقیق اهداف کسب‌وکار و شناخت نیازهای فنی پروژه',
      en: 'In-depth analysis of business goals and technical scope',
    },
  },
  {
    step: '۰۲',
    title: { fa: 'طراحی و معماری', en: 'Design & Architecture' },
    description: {
      fa: 'ترسیم وایرفریم‌ها، پروتوتایپ تجربه کاربری و انتخاب پشته نرم‌افزاری',
      en: 'Wireframing, UI/UX prototyping, and tech-stack blueprinting',
    },
  },
  {
    step: '۰۳',
    title: { fa: 'توسعه و پیاده‌سازی', en: 'Development & Testing' },
    description: {
      fa: 'برنامه‌نویسی چابک، بازبینی مستمر کدها و آزمون‌های تضمین کیفیت',
      en: 'Agile development, regular code reviews, and quality assurance',
    },
  },
  {
    step: '۰۴',
    title: { fa: 'پشتیبانی و توسعه مداوم', en: 'Deployment & Support' },
    description: {
      fa: 'راه‌اندازی امن روی زیرساخت و همراهی مداوم برای ارتقای پایدار',
      en: 'Secure cloud deployment and continuous feature scaling',
    },
  },
]

export const workflowSteps = [
  {
    step: '۰۱',
    title: { fa: 'تحلیل عمیق و نیازسنجی', en: 'Discovery & Analysis' },
    desc: {
      fa: 'بررسی اهداف تجاری، شناخت مخاطب هدف و استخراج دقیق مشخصات فنی و دامنه‌کاری پروژه.',
      en: 'Evaluating business goals, target audience analysis, and scoping technical requirements.',
    },
    icon: 'Search',
  },
  {
    step: '۰۲',
    title: { fa: 'معماری و طراحی محصول', en: 'Architecture & UI/UX' },
    desc: {
      fa: 'طراحی معماری میکروسرویس/ابری و پروتوتایپ‌های تعاملی با رعایت آخرین استانداردهای تجربه کاربری.',
      en: 'Designing scalable system architecture and UX/UI wireframes with modern principles.',
    },
    icon: 'PenTool',
  },
  {
    step: '۰۳',
    title: { fa: 'توسعه چابک و آزمون کیفی', en: 'Agile Dev & QA' },
    desc: {
      fa: 'کدنویسی تمیز با فریم‌ورک‌های مدرن، یکپارچه‌سازی مدل‌های AI و تست‌های خودکار امنیت و کارایی.',
      en: 'Clean development with modern stacks, AI integration, and rigorous testing.',
    },
    icon: 'Code2',
  },
  {
    step: '۰۴',
    title: { fa: 'استقرار و پشتیبانی مقیاس‌پذیر', en: 'Deploy & Scaling' },
    desc: {
      fa: 'تحویل بر بستر زیرساخت‌های پایدار ابری، مانیتورینگ عملکرد و پشتیبانی فنی بدون توقف.',
      en: 'Cloud deployment, performance observability, and continuous technical support.',
    },
    icon: 'Rocket',
  },
]


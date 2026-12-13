// app/data/team.ts
import type { TeamMember } from '~/types'

export const teamMembers: TeamMember[] = [
  {
    id: 'hosna-ghahramani',
    name: {
      fa: 'حسنا قهرمانی',
      en: 'Hosna Ghahramani',
    },
    role: {
      fa: 'مهندس و پژوهشگر هوش مصنوعی',
      en: 'AI Engineer & Researcher',
    },
    bio: {
      fa: 'متخصص یادگیری عمیق، MLOps، اتوماسیون فرآیندها با n8n، توسعه سرویس‌های FastAPI و امنیت شبکه‌های هوشمند.',
      en: 'Specializing in Deep Learning, MLOps, FastAPI microservices, n8n workflow automation, and intelligent network security.',
    },
    skills: ['Deep Learning', 'FastAPI & Docker', 'MLOps & n8n'],
    avatar: 'https://github.com/Hosnaqh9.png',
    resume: '/resumes/hosna-ghahramani-cv.pdf',
    socials: {
      github: 'https://github.com/Hosnaqh9',
      linkedin: 'https://www.linkedin.com/in/hosna-ghahramani',
    },
  },
  {
    id: 'mahdiyeh-velayi',
    name: {
      fa: 'مهدیه ولایی',
      en: 'Mahdiyeh Velayi',
    },
    role: {
      fa: 'مهندس هوش مصنوعی و امنیت شبکه',
      en: 'AI Engineer & Network Specialist',
    },
    bio: {
      fa: 'پژوهشگر و مدرس دانشگاه؛ متخصص یادگیری عمیق، پایش هوشمند و تشخیص ناهنجاری شبکه و امنیت سامانه‌های IoMT و IIoT.',
      en: 'AI researcher and university lecturer focused on deep learning, AI-assisted network anomaly detection, and IoMT/IIoT security.',
    },
    skills: ['Deep Learning', 'Network Security', 'Federated Learning'],
    avatar: '/team/member2.jpg',
    resume: '/resumes/mahdiyeh-velayi-cv.pdf',
    socials: {
      github: 'https://github.com/mahdiyeh',
      linkedin: 'https://www.linkedin.com/in/mahdiyeh-velayi',
    },
  },
  {
    id: 'fardin-piroozi',
    name: {
      fa: 'فردین پیروزی',
      en: 'Fardin Piroozi',
    },
    role: {
      fa: 'مهندس علم داده و هوش مصنوعی',
      en: 'Data Science & AI Engineer',
    },
    bio: {
      fa: 'متخصص علم داده، بینایی ماشین، پردازش زبان طبیعی (NLP)، تحلیل سری‌های زمانی و طراحی ایجنت‌های هوشمند.',
      en: 'Focused on data science, computer vision, Persian NLP, time-series forecasting, and production LLM automation agents.',
    },
    skills: ['Computer Vision', 'NLP & LLMs', 'Data Science'],
    avatar: 'https://github.com/Im-Fardin.png',
    resume: '/resumes/fardin-piroozi-cv.pdf',
    socials: {
      github: 'https://github.com/Im-Fardin',
      linkedin: 'https://www.linkedin.com/in/fardin-deregeh/',
    },
  },
  {
    id: 'mersad-karimi',
    name: {
      fa: 'مرصاد کریمی',
      en: 'Mersad Karimi',
    },
    role: {
      fa: 'توسعه‌دهنده لینوکس نهفته (Embedded Linux)',
      en: 'Embedded Linux Developer',
    },
    bio: {
      fa: 'متخصص یکپارچه‌سازی سیستم‌های لینوکس نهفته، سفارشی‌سازی بوت‌لودر U-Boot، بیلد سیستم‌های Yocto و طراحی سیستم‌های بلادرنگ.',
      en: 'Specialized in Embedded Linux integration, U-Boot customization, Yocto build systems, and real-time PREEMPT-RT architectures.',
    },
    skills: ['Embedded Linux', 'Yocto & U-Boot', 'PREEMPT-RT'],
    avatar: 'https://github.com/xmersad.png',
    resume: '/resumes/Mersad-Karimi-cv.pdf',
    socials: {
      github: 'https://github.com/xmersad',
      linkedin: 'https://www.linkedin.com/in/mersadk',
    },
  },
  {
    id: 'omidreza-shahbazi',
    name: {
      fa: 'امیدرضا شهبازی',
      en: 'Omidreza Shahbazi',
    },
    role: {
      fa: 'توسعه‌دهنده فول‌استک وب',
      en: 'Full-Stack Web Developer',
    },
    bio: {
      fa: 'متخصص توسعه وب مدرن با Nuxt 4، TypeScript و NestJS و یکپارچه‌سازی مدل‌های هوش مصنوعی با رابط‌های کاربری مقیاس‌پذیر.',
      en: 'Specializing in Nuxt 4, TypeScript, and NestJS architectures, bridging machine learning models with scalable web interfaces.',
    },
    skills: ['Nuxt 4 & Vue 3', 'TypeScript & NestJS', 'AI Web Integration'],
    avatar: 'https://github.com/itzOmidReza.png',
    resume: '/resumes/omidreza-shahbazi-cv.pdf',
    socials: {
      github: 'https://github.com/itzOmidReza',
      linkedin: 'https://www.linkedin.com/in/itzomidreza/',
    },
  },
]

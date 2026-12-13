// app/data/capabilities.ts
import type { LocalizedString } from '~/types'

export interface CapabilityItem {
  id: string
  serviceId: string
  title: LocalizedString
  description: LocalizedString
  iconName: 'ChartColumn' | 'BrainCircuit' | 'Cpu' | 'DatabaseZap'
  glazeCard: string
  glazeHover: string
  glazeIcon: string
}

export const capabilities: CapabilityItem[] = [
  {
    id: 'business-analysis',
    serviceId: 'data-bi',
    title: {
      fa: 'آنالیز کسب‌وکار',
      en: 'Business Intelligence',
    },
    description: {
      fa: 'تحلیل دقیق داده‌های تجاری برای شناسایی نقاط رشد و بهینه‌سازی استراتژی‌های فروش با هوش مصنوعی.',
      en: 'Actionable commercial analytics to uncover growth opportunities and optimize revenue strategies with AI.',
    },
    iconName: 'ChartColumn',
    glazeCard:
      'from-cyan-500/[0.07] via-card/80 to-blue-500/[0.09] dark:from-cyan-500/[0.12] dark:via-card/60 dark:to-blue-500/[0.14] border-cyan-500/20 hover:border-cyan-500/45',
    glazeHover: 'from-cyan-500/15 to-blue-500/15',
    glazeIcon:
      'bg-cyan-500/12 text-cyan-600 dark:text-cyan-400 border-cyan-500/25 group-hover:bg-cyan-500 group-hover:text-white group-hover:shadow-cyan-500/30',
  },
  {
    id: 'modern-ai',
    serviceId: 'ai-ml',
    title: {
      fa: 'هوشمندسازی نوین',
      en: 'Applied Machine Learning',
    },
    description: {
      fa: 'پیاده‌سازی مدل‌های یادگیری ماشین برای خودکارسازی تصمیمات پیچیده و افزایش دقت عملیاتی.',
      en: 'Custom machine learning models engineered to automate complex decisions and boost operational precision.',
    },
    iconName: 'BrainCircuit',
    glazeCard:
      'from-teal-500/[0.07] via-card/80 to-emerald-500/[0.09] dark:from-teal-500/[0.12] dark:via-card/60 dark:to-emerald-500/[0.14] border-teal-500/20 hover:border-teal-500/45',
    glazeHover: 'from-teal-500/15 to-emerald-500/15',
    glazeIcon:
      'bg-teal-500/12 text-teal-600 dark:text-teal-400 border-teal-500/25 group-hover:bg-teal-500 group-hover:text-white group-hover:shadow-teal-500/30',
  },
  {
    id: 'intelligent-automation',
    serviceId: 'iot-ot',
    title: {
      fa: 'اتوماسیون هوشمند',
      en: 'Intelligent Automation',
    },
    description: {
      fa: 'حذف کارهای تکراری و خسته‌کننده با استفاده از ربات‌های نرم‌افزاری و الگوریتم‌های هوشمند.',
      en: 'Eliminate repetitive manual workflows with resilient software agents and smart orchestration.',
    },
    iconName: 'Cpu',
    glazeCard:
      'from-sky-500/[0.07] via-card/80 to-indigo-500/[0.09] dark:from-sky-500/[0.12] dark:via-card/60 dark:to-indigo-500/[0.14] border-sky-500/20 hover:border-sky-500/45',
    glazeHover: 'from-sky-500/15 to-indigo-500/15',
    glazeIcon:
      'bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/25 group-hover:bg-sky-500 group-hover:text-white group-hover:shadow-sky-500/30',
  },
  {
    id: 'big-data',
    serviceId: 'data-bi',
    title: {
      fa: 'تحلیل داده‌های حجیم',
      en: 'Big Data Engineering',
    },
    description: {
      fa: 'پردازش و استخراج بینش‌های ارزشمند از کلان‌داده‌ها (Big Data) برای پیش‌بینی دقیق بازار.',
      en: 'High-throughput data pipelines and predictive modeling to turn massive datasets into market clarity.',
    },
    iconName: 'DatabaseZap',
    glazeCard:
      'from-emerald-500/[0.07] via-card/80 to-cyan-500/[0.09] dark:from-emerald-500/[0.12] dark:via-card/60 dark:to-cyan-500/[0.14] border-emerald-500/20 hover:border-emerald-500/45',
    glazeHover: 'from-emerald-500/15 to-cyan-500/15',
    glazeIcon:
      'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25 group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-emerald-500/30',
  },
]

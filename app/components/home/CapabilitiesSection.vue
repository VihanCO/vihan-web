<!-- app/components/home/CapabilitiesSection.vue -->
<script setup lang="ts">
import {
  Sparkle,
  ChartColumn,
  BrainCircuit,
  Cpu,
  DatabaseZap,
  ArrowUpLeft
} from '@lucide/vue'

const localePath = useLocalePath()

const capabilities = [
  {
    id: 'business-analysis',
    title: 'آنالیز کسب‌وکار',
    description: 'تحلیل دقیق داده‌های تجاری برای شناسایی نقاط رشد و بهینه‌سازی استراتژی‌های فروش با هوش مصنوعی.',
    icon: ChartColumn,
    glazeCard: 'from-cyan-500/[0.07] via-card/80 to-blue-500/[0.09] dark:from-cyan-500/[0.12] dark:via-card/60 dark:to-blue-500/[0.14] border-cyan-500/20 hover:border-cyan-500/45',
    glazeHover: 'from-cyan-500/15 to-blue-500/15',
    glazeIcon: 'bg-cyan-500/12 text-cyan-600 dark:text-cyan-400 border-cyan-500/25 group-hover:bg-cyan-500 group-hover:text-white group-hover:shadow-cyan-500/30',
  },
  {
    id: 'modern-ai',
    title: 'هوشمندسازی نوین',
    description: 'پیاده‌سازی مدل‌های یادگیری ماشین برای خودکارسازی تصمیمات پیچیده و افزایش دقت عملیاتی.',
    icon: BrainCircuit,
    glazeCard: 'from-teal-500/[0.07] via-card/80 to-emerald-500/[0.09] dark:from-teal-500/[0.12] dark:via-card/60 dark:to-emerald-500/[0.14] border-teal-500/20 hover:border-teal-500/45',
    glazeHover: 'from-teal-500/15 to-emerald-500/15',
    glazeIcon: 'bg-teal-500/12 text-teal-600 dark:text-teal-400 border-teal-500/25 group-hover:bg-teal-500 group-hover:text-white group-hover:shadow-teal-500/30',
  },
  {
    id: 'intelligent-automation',
    title: 'اتوماسیون هوشمند',
    description: 'حذف کارهای تکراری و خسته‌کننده با استفاده از ربات‌های نرم‌افزاری و الگوریتم‌های هوشمند.',
    icon: Cpu,
    glazeCard: 'from-sky-500/[0.07] via-card/80 to-indigo-500/[0.09] dark:from-sky-500/[0.12] dark:via-card/60 dark:to-indigo-500/[0.14] border-sky-500/20 hover:border-sky-500/45',
    glazeHover: 'from-sky-500/15 to-indigo-500/15',
    glazeIcon: 'bg-sky-500/12 text-sky-600 dark:text-sky-400 border-sky-500/25 group-hover:bg-sky-500 group-hover:text-white group-hover:shadow-sky-500/30',
  },
  {
    id: 'big-data',
    title: 'تحلیل داده‌های حجیم',
    description: 'پردازش و استخراج بینش‌های ارزشمند از کلان‌داده‌ها (Big Data) برای پیش‌بینی دقیق بازار.',
    icon: DatabaseZap,
    glazeCard: 'from-emerald-500/[0.07] via-card/80 to-cyan-500/[0.09] dark:from-emerald-500/[0.12] dark:via-card/60 dark:to-cyan-500/[0.14] border-emerald-500/20 hover:border-emerald-500/45',
    glazeHover: 'from-emerald-500/15 to-cyan-500/15',
    glazeIcon: 'bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border-emerald-500/25 group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-emerald-500/30',
  },
]
</script>

<template>
  <section id="capabilities" class="w-full py-20 md:py-28 relative overflow-hidden bg-background">
    <!-- پترن و هاله پس‌زمینه -->
    <div
      class="absolute top-0 right-0 w-full h-full bg-[radial-gradient(40%_40%_at_50%_0%,var(--primary)_0%,transparent_100%)] opacity-[0.03] dark:opacity-[0.08] pointer-events-none"
    ></div>

    <div class="max-w-7xl mx-auto px-6 lg:px-8">
      <!-- هدر سکشن با خط مرزی پایین -->
      <div class="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-border/50 pb-10">
        <div class="space-y-4">
          <div class="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 w-fit">
            <Sparkle class="h-3.5 w-3.5 text-primary fill-primary" />
            <span class="text-primary font-bold text-xs uppercase tracking-widest">
              Our Capabilities
            </span>
          </div>

          <h2 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-foreground leading-tight">
            راهکارهایی برای <br />
            <span class="text-primary">دنیای فردا</span>
          </h2>
        </div>

        <p class="text-muted-foreground max-w-md text-base md:text-lg leading-relaxed font-medium">
          ما با بهره‌گیری از دانش روز دنیا در حوزه IT و AI، خدماتی ارائه می‌دهیم که کسب‌وکار شما را در لبه تکنولوژی نگه می‌دارد.
        </p>
      </div>

      <!-- گرید ۴تایی کارت‌ها -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="item in capabilities"
          :key="item.id"
          class="group relative p-8 bg-gradient-to-br backdrop-blur-xl border rounded-[2.5rem] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.7),0_10px_30px_-15px_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08),0_10px_30px_-15px_rgba(0,0,0,0.4)] transition-all duration-500 hover:-translate-y-2.5 hover:shadow-2xl overflow-hidden flex flex-col justify-between"
          :class="item.glazeCard"
        >
          <!-- هاله ملایم پس‌زمینه هنگام هاور -->
          <div
            class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br pointer-events-none"
            :class="item.glazeHover"
          ></div>

          <div class="relative z-10 flex flex-col h-full">
            <!-- آیکون بالا -->
            <div
              class="mb-8 p-4 border rounded-2xl w-fit transition-all duration-500 group-hover:shadow-lg group-hover:-rotate-6"
              :class="item.glazeIcon"
            >
              <component
                :is="item.icon"
                class="h-8 w-8 transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <!-- عنوان و توضیح -->
            <h3 class="font-black text-2xl mb-4 group-hover:text-primary transition-colors">
              {{ item.title }}
            </h3>

            <p class="text-muted-foreground leading-relaxed text-sm md:text-base mb-8 grow">
              {{ item.description }}
            </p>

            <!-- لینک و دکمه کاوش سرویس -->
            <NuxtLink :to="localePath('/services')" class="mt-auto">
              <div class="flex items-center justify-between cursor-pointer border-t border-border/50 pt-6 group/link">
                <span class="text-sm font-bold text-foreground/75 group-hover:text-primary transition-colors">
                  کاوش سرویس
                </span>
                <div
                  class="p-2.5 rounded-full bg-secondary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                >
                  <ArrowUpLeft
                    class="h-4 w-4 transition-transform group-hover:scale-110 rtl:rotate-0 ltr:-rotate-90"
                  />
                </div>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

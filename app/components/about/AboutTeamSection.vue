<!-- app/components/about/AboutTeamSection.vue -->
<script setup lang="ts">
import { Users, FileDown } from '@lucide/vue'
import { Card, CardHeader, CardTitle, CardContent } from '~/components/ui/card'
import { Avatar, AvatarImage, AvatarFallback } from '~/components/ui/avatar'
import { Badge } from '~/components/ui/badge'
import { teamMembers } from '~/data/team'
import { useLocalized } from '~/composables/useLocalized'

const { l } = useLocalized()
</script>

<template>
  <section class="max-w-7xl mx-auto px-6 lg:px-8 w-full py-6">
    <div class="flex items-center justify-start gap-3 mb-12 ps-4 border-s-4 border-primary">
      <Users class="h-7 w-7 text-primary" />
      <h2 class="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
        {{ $t('about_page.team_title') }}
      </h2>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
      <Card
        v-for="member in teamMembers"
        :key="member.id"
        class="flex flex-col justify-between py-6 shadow-sm overflow-hidden group hover:shadow-2xl transition-all duration-500 border-muted/50 bg-card/50 backdrop-blur-sm rounded-xl"
      >
        <CardHeader class="flex flex-col items-center p-6 text-center">
          <Avatar class="w-28 h-28 mb-4 border-4 border-background shadow-xl group-hover:scale-105 transition-transform duration-300">
            <AvatarImage
              v-if="member?.avatar && member.avatar.trim() !== ''"
              :src="member.avatar"
              :alt="member?.name ? l(member.name) : $t('about_page.team_alt_fallback')"
              class="aspect-square size-full object-cover"
            />
            <AvatarFallback class="bg-muted flex size-full items-center justify-center rounded-full text-2xl font-bold">
              {{ member?.name && l(member.name) ? l(member.name).trim().charAt(0) : $t('about_page.team_initial_fallback') }}
            </AvatarFallback>
          </Avatar>

          <CardTitle class="font-semibold text-xl mb-1 group-hover:text-primary transition-colors">
            {{ member?.name ? l(member.name) : '' }}
          </CardTitle>

          <Badge variant="secondary" class="mb-4 font-normal text-xs">
            {{ member?.role ? l(member.role) : '' }}
          </Badge>

          <p class="text-sm text-muted-foreground leading-relaxed min-h-15">
            {{ member?.bio ? l(member.bio) : '' }}
          </p>

          <div v-if="member?.skills?.length" class="flex flex-wrap justify-center gap-1.5 mt-2">
            <Badge
              v-for="(skill, sIdx) in (member.skills ?? []).slice(0, 3)"
              :key="sIdx"
              variant="outline"
              class="text-[10px] px-2 py-0.5 font-normal"
            >
              {{ skill }}
            </Badge>
          </div>
        </CardHeader>

        <CardContent class="px-6 flex flex-col items-center gap-4 pb-8">
          <div class="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-2"></div>

          <div class="flex items-center justify-center gap-2">
            <a
              v-if="member?.socials?.github"
              :href="member.socials.github"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center size-9 rounded-full hover:bg-primary/10 hover:text-primary dark:hover:bg-accent/50 text-muted-foreground transition-all"
              aria-label="GitHub"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                <path d="M9 18c-4.51 2-5-2-7-2"></path>
              </svg>
            </a>

            <a
              v-if="member?.socials?.linkedin"
              :href="member.socials.linkedin"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center size-9 rounded-full hover:bg-primary/10 hover:text-primary dark:hover:bg-accent/50 text-muted-foreground transition-all"
              aria-label="LinkedIn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect width="4" height="12" x="2" y="9"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>

            <a
              v-if="member?.resume || member?.resumeUrl"
              :href="member.resume || member.resumeUrl"
              target="_blank"
              download
              class="inline-flex items-center justify-center text-xs font-medium border bg-background shadow-xs dark:bg-input/30 dark:border-input dark:hover:bg-input/50 h-8 px-3 mr-2 gap-2 rounded-full border-primary/20 hover:border-primary hover:bg-primary hover:text-white transition-all duration-300"
            >
              <FileDown class="w-4 h-4" />
              <span>{{ $t('about_page.download_resume') }}</span>
            </a>
            <span
              v-else
              class="inline-flex items-center justify-center text-xs font-medium border bg-background/50 text-muted-foreground/50 h-8 px-3 ms-2 gap-2 rounded-full border-border/40 cursor-not-allowed"
            >
              <FileDown class="w-4 h-4 opacity-50" />
              <span>{{ $t('about_page.download_resume') }}</span>
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
</template>

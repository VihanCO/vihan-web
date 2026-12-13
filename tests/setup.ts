// tests/setup.ts
import { config } from '@vue/test-utils'
import fa from '../i18n/locales/fa.json'

function resolveKey(obj: Record<string, any>, key: string): string {
  const parts = key.split('.')
  let current: any = obj
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = current[part]
    } else {
      return key
    }
  }
  return typeof current === 'string' ? current : key
}

config.global.mocks = {
  ...config.global.mocks,
  $t: (key: string) => resolveKey(fa, key),
}

config.global.stubs = {
  ...config.global.stubs,
  NuxtImg: {
    inheritAttrs: false,
    template: '<img v-bind="$attrs" />',
  },
}

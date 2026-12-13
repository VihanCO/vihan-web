// app/composables/useContactForm.ts
import { ref, reactive } from 'vue'
import type { ContactFormData } from '~/types'

export interface ContactFormErrors {
  name?: string
  phone?: string
  subject?: string
  description?: string
}

const VALIDATION_MESSAGES = {
  fa: {
    name: 'لطفاً نام کامل خود را وارد کنید (حداقل ۲ کاراکتر).',
    phoneRequired: 'لطفاً شماره تماس خود را وارد کنید.',
    phoneInvalid: 'لطفاً یک شماره تماس یا موبایل معتبر وارد کنید.',
    description: 'لطفاً توضیحاتی پیرامون پروژه یا ایده خود بنویسید (حداقل ۵ کاراکتر).',
    submitError: 'خطایی در ثبت پیام رخ داد. لطفاً دوباره تلاش کنید.',
  },
  en: {
    name: 'Please enter your full name (at least 2 characters).',
    phoneRequired: 'Please enter your phone number.',
    phoneInvalid: 'Please enter a valid phone or mobile number.',
    description: 'Please provide a brief description of your project (at least 5 characters).',
    submitError: 'An error occurred while sending your message. Please try again.',
  },
} as const

function normalizeDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
}

export function useContactForm(initialValues?: Partial<ContactFormData>) {
  let localeRef = ref('fa')
  try {
    // @ts-ignore
    if (typeof useI18n === 'function') {
      // @ts-ignore
      const i18n = useI18n()
      if (i18n?.locale) localeRef = i18n.locale
    }
  } catch {
    // Fallback for isolated unit tests
  }

  const msg = () => (localeRef.value === 'en' ? VALIDATION_MESSAGES.en : VALIDATION_MESSAGES.fa)

  const form = reactive<ContactFormData>({
    name: initialValues?.name || '',
    phone: initialValues?.phone || '',
    subject: initialValues?.subject || '',
    description: initialValues?.description || '',
  })

  const errors = reactive<ContactFormErrors>({})
  const isSubmitting = ref(false)
  const isSubmitted = ref(false)
  const errorMessage = ref<string | null>(null)

  const validate = (): boolean => {
    errors.name = undefined
    errors.phone = undefined
    errors.subject = undefined
    errors.description = undefined
    errorMessage.value = null

    const m = msg()
    let isValid = true

    if (!form.name || form.name.trim().length < 2) {
      errors.name = m.name
      isValid = false
    }

    const phoneTrimmed = normalizeDigits(form.phone).trim().replace(/\s+/g, '')
    const phoneRegex = /^(\+98|0)?9\d{9}$|^(\+98|0)\d{2,3}\d{7,8}$/
    if (!phoneTrimmed) {
      errors.phone = m.phoneRequired
      isValid = false
    } else if (phoneTrimmed.length < 8 || (!phoneRegex.test(phoneTrimmed) && phoneTrimmed.replace(/\D/g, '').length < 8)) {
      errors.phone = m.phoneInvalid
      isValid = false
    }

    if (!form.description || form.description.trim().length < 5) {
      errors.description = m.description
      isValid = false
    }

    return isValid
  }

  const handleSubmit = async (
    customSubmitFn?: (data: ContactFormData) => Promise<void> | void
  ): Promise<boolean> => {
    if (!validate()) {
      return false
    }

    isSubmitting.value = true
    errorMessage.value = null

    try {
      if (customSubmitFn) {
        await customSubmitFn({ ...form })
      } else {
        // شبیه‌سازی ارسال به سرور
        await new Promise((resolve) => setTimeout(resolve, 800))
      }
      isSubmitted.value = true
      return true
    } catch (err: any) {
      errorMessage.value = err?.message || msg().submitError
      return false
    } finally {
      isSubmitting.value = false
    }
  }

  const resetForm = () => {
    form.name = initialValues?.name || ''
    form.phone = initialValues?.phone || ''
    form.subject = initialValues?.subject || ''
    form.description = initialValues?.description || ''

    errors.name = undefined
    errors.phone = undefined
    errors.subject = undefined
    errors.description = undefined

    isSubmitting.value = false
    isSubmitted.value = false
    errorMessage.value = null
  }

  return {
    form,
    errors,
    isSubmitting,
    isSubmitted,
    errorMessage,
    validate,
    handleSubmit,
    resetForm,
  }
}


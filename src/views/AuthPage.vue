<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import SvgIcon from '@/components/common/SvgIcon.vue'

const router = useRouter()
const authStore = useAuthStore()

const mode = ref('login') // 'login' | 'register'
const name = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)
const success = ref('')

async function handleSubmit() {
  error.value = ''
  success.value = ''
  loading.value = true

  try {
    if (mode.value === 'register') {
      await authStore.signUp(email.value, password.value, name.value)
      success.value = 'Akun berhasil dibuat! Silakan cek email untuk verifikasi.'
    } else {
      await authStore.signIn(email.value, password.value)
      router.push('/')
    }
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

function toggleMode() {
  mode.value = mode.value === 'login' ? 'register' : 'login'
  error.value = ''
  success.value = ''
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-page__header">
      <SvgIcon name="open-quran-islam" :size="48" class="auth-page__logo" />
      <h1 class="auth-page__title">DoaKu</h1>
      <p class="auth-page__subtitle">{{ mode === 'login' ? 'Masuk ke akun Anda' : 'Buat akun baru' }}</p>
    </div>

    <form class="auth-page__form" @submit.prevent="handleSubmit">
      <div v-if="mode === 'register'" class="auth-page__field">
        <label>Nama</label>
        <input v-model="name" type="text" placeholder="Nama lengkap" required />
      </div>

      <div class="auth-page__field">
        <label>Email</label>
        <input v-model="email" type="email" placeholder="email@contoh.com" required />
      </div>

      <div class="auth-page__field">
        <label>Password</label>
        <input v-model="password" type="password" placeholder="Minimal 6 karakter" minlength="6" required />
      </div>

      <p v-if="error" class="auth-page__error">{{ error }}</p>
      <p v-if="success" class="auth-page__success">{{ success }}</p>

      <button class="auth-page__submit" type="submit" :disabled="loading">
        {{ loading ? 'Memproses...' : (mode === 'login' ? 'Masuk' : 'Daftar') }}
      </button>
    </form>

    <div class="auth-page__footer">
      <button class="auth-page__toggle" @click="toggleMode">
        {{ mode === 'login' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Masuk' }}
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.auth-page {
  padding: $space-8 $space-5;
  min-height: 80vh;
  display: flex;
  flex-direction: column;
  justify-content: center;

  &__header {
    text-align: center;
    margin-bottom: $space-8;
  }

  &__logo {
    color: $color-primary-700;
    margin-bottom: $space-3;
  }

  &__title {
    font-size: $font-size-2xl;
    font-weight: 700;
    color: $color-text-primary;
  }

  &__subtitle {
    font-size: $font-size-sm;
    color: $color-text-secondary;
    margin-top: $space-1;
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: $space-4;
  }

  &__field {
    display: flex;
    flex-direction: column;
    gap: $space-1;

    label {
      font-size: $font-size-sm;
      font-weight: 600;
      color: $color-text-primary;
    }

    input {
      padding: $space-3 $space-4;
      border: 1px solid $color-neutral-300;
      border-radius: $radius-md;
      font-size: $font-size-base;
      color: $color-text-primary;
      background: $color-bg-card;
      transition: border-color $transition-fast;

      &:focus {
        outline: none;
        border-color: $color-primary-600;
      }

      &::placeholder {
        color: $color-neutral-400;
      }
    }
  }

  &__error {
    font-size: $font-size-sm;
    color: $color-error;
    text-align: center;
  }

  &__success {
    font-size: $font-size-sm;
    color: $color-success;
    text-align: center;
  }

  &__submit {
    padding: $space-3;
    background: $color-primary-700;
    color: $color-text-on-primary;
    border-radius: $radius-md;
    font-weight: 600;
    font-size: $font-size-base;
    transition: background $transition-fast;

    &:active {
      background: $color-primary-800;
    }

    &:disabled {
      opacity: 0.6;
    }
  }

  &__footer {
    text-align: center;
    margin-top: $space-6;
  }

  &__toggle {
    font-size: $font-size-sm;
    color: $color-primary-600;
    font-weight: 500;
  }
}
</style>

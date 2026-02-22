<script setup>
import { ref, onMounted } from 'vue'
import { useNotesStore } from '@/stores/notes'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import SvgIcon from '@/components/common/SvgIcon.vue'

const notesStore = useNotesStore()
const authStore = useAuthStore()
const router = useRouter()

const showForm = ref(false)
const editingId = ref(null)
const title = ref('')
const content = ref('')
const saving = ref(false)

onMounted(async () => {
  if (!authStore.isLoggedIn) {
    router.push('/auth')
    return
  }
  try { await notesStore.fetchNotes() } catch {}
})

function openNew() {
  editingId.value = null
  title.value = ''
  content.value = ''
  showForm.value = true
}

function openEdit(note) {
  editingId.value = note.id
  title.value = note.title
  content.value = note.content
  showForm.value = true
}

async function saveNote() {
  if (!title.value.trim()) return
  saving.value = true
  try {
    if (editingId.value) {
      await notesStore.updateNote(editingId.value, title.value, content.value)
    } else {
      await notesStore.addNote(title.value, content.value)
    }
    showForm.value = false
  } catch {}
  saving.value = false
}

async function removeNote(id) {
  if (!confirm('Hapus catatan ini?')) return
  try { await notesStore.deleteNote(id) } catch {}
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric'
  })
}
</script>

<template>
  <div class="notes-page">
    <div class="notes-page__top">
      <h2 class="notes-page__title">Catatan</h2>
      <button class="notes-page__add" @click="openNew">
        <span>+</span> Tulis
      </button>
    </div>

    <!-- Note Form -->
    <div v-if="showForm" class="notes-page__form">
      <input v-model="title" class="notes-page__input" type="text" placeholder="Judul catatan..." />
      <textarea v-model="content" class="notes-page__textarea" rows="5" placeholder="Tulis catatan..." />
      <div class="notes-page__form-actions">
        <button class="notes-page__btn notes-page__btn--cancel" @click="showForm = false">Batal</button>
        <button class="notes-page__btn notes-page__btn--save" :disabled="saving" @click="saveNote">
          {{ saving ? 'Menyimpan...' : 'Simpan' }}
        </button>
      </div>
    </div>

    <!-- Notes List -->
    <div v-if="notesStore.loading" class="notes-page__empty">Memuat...</div>
    <div v-else-if="notesStore.notes.length === 0 && !showForm" class="notes-page__empty">
      <SvgIcon name="book" :size="32" />
      <p>Belum ada catatan</p>
      <p class="notes-page__empty-sub">Tulis doa, refleksi, atau pengalaman ruqyah Anda</p>
    </div>

    <div v-else class="notes-page__list">
      <div v-for="note in notesStore.notes" :key="note.id" class="notes-page__card" @click="openEdit(note)">
        <div class="notes-page__card-header">
          <h3 class="notes-page__card-title">{{ note.title }}</h3>
          <button class="notes-page__card-delete" @click.stop="removeNote(note.id)">
            <span>&times;</span>
          </button>
        </div>
        <p v-if="note.content" class="notes-page__card-content">{{ note.content }}</p>
        <span class="notes-page__card-date">{{ formatDate(note.updated_at || note.created_at) }}</span>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.notes-page {
  padding: $space-4;

  &__top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: $space-4;
  }

  &__title {
    font-size: $font-size-lg;
    font-weight: 700;
    color: $color-text-primary;
  }

  &__add {
    display: flex;
    align-items: center;
    gap: $space-1;
    padding: $space-2 $space-3;
    background: $color-primary-700;
    color: $color-text-on-primary;
    border-radius: $radius-md;
    font-size: $font-size-sm;
    font-weight: 600;
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: $space-3;
    margin-bottom: $space-4;
    padding: $space-4;
    background: $color-bg-card;
    border: 1px solid $color-neutral-200;
    border-radius: $radius-lg;
  }

  &__input, &__textarea {
    padding: $space-3;
    border: 1px solid $color-neutral-300;
    border-radius: $radius-md;
    font-size: $font-size-base;
    color: $color-text-primary;
    background: $color-bg-primary;
    font-family: inherit;

    &:focus {
      outline: none;
      border-color: $color-primary-600;
    }

    &::placeholder {
      color: $color-neutral-400;
    }
  }

  &__textarea {
    resize: vertical;
    min-height: 100px;
  }

  &__form-actions {
    display: flex;
    gap: $space-2;
    justify-content: flex-end;
  }

  &__btn {
    padding: $space-2 $space-4;
    border-radius: $radius-md;
    font-weight: 600;
    font-size: $font-size-sm;

    &--cancel {
      color: $color-text-secondary;
    }

    &--save {
      background: $color-primary-700;
      color: $color-text-on-primary;

      &:disabled { opacity: 0.6; }
    }
  }

  &__empty {
    text-align: center;
    padding: $space-10 $space-4;
    color: $color-neutral-500;

    p { margin-top: $space-2; }

    &-sub {
      font-size: $font-size-sm;
      color: $color-neutral-400;
    }
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: $space-3;
  }

  &__card {
    padding: $space-4;
    background: $color-bg-card;
    border: 1px solid $color-neutral-200;
    border-radius: $radius-lg;
    cursor: pointer;
    transition: border-color $transition-fast;

    &:active {
      border-color: $color-primary-300;
    }

    &-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    &-title {
      font-size: $font-size-base;
      font-weight: 600;
      color: $color-text-primary;
    }

    &-delete {
      color: $color-neutral-400;
      font-size: $font-size-xl;
      line-height: 1;
      padding: 0 $space-1;
    }

    &-content {
      font-size: $font-size-sm;
      color: $color-text-secondary;
      margin-top: $space-2;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    &-date {
      display: block;
      font-size: $font-size-xs;
      color: $color-neutral-400;
      margin-top: $space-2;
    }
  }
}
</style>

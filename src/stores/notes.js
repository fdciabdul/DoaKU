import { defineStore } from 'pinia'
import { supabase } from '@/lib/supabase'

export const useNotesStore = defineStore('notes', {
  state: () => ({
    notes: [],
    loading: false
  }),
  actions: {
    async fetchNotes() {
      this.loading = true
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .order('updated_at', { ascending: false })
      if (error) throw error
      this.notes = data || []
      this.loading = false
    },

    async addNote(title, content) {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      const { data, error } = await supabase
        .from('notes')
        .insert({ user_id: user.id, title, content })
        .select()
        .single()
      if (error) throw error
      this.notes.unshift(data)
      return data
    },

    async updateNote(id, title, content) {
      const { data, error } = await supabase
        .from('notes')
        .update({ title, content, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single()
      if (error) throw error
      const idx = this.notes.findIndex(n => n.id === id)
      if (idx !== -1) this.notes[idx] = data
      return data
    },

    async deleteNote(id) {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id)
      if (error) throw error
      this.notes = this.notes.filter(n => n.id !== id)
    }
  }
})

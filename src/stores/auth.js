import { defineStore } from 'pinia'
import { supabase } from '@/lib/supabase'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    loading: true
  }),
  getters: {
    isLoggedIn: (state) => !!state.user,
    displayName: (state) => {
      if (!state.user) return ''
      return state.user.user_metadata?.name || state.user.email?.split('@')[0] || ''
    }
  },
  actions: {
    async init() {
      const { data: { session } } = await supabase.auth.getSession()
      this.user = session?.user ?? null
      this.loading = false

      supabase.auth.onAuthStateChange((_event, session) => {
        this.user = session?.user ?? null
      })
    },

    async signUp(email, password, name) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } }
      })
      if (error) throw error
      return data
    },

    async signIn(email, password) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      if (error) throw error
      return data
    },

    async signOut() {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      this.user = null
    },

    async updateProfile(updates) {
      const { data, error } = await supabase.auth.updateUser({
        data: updates
      })
      if (error) throw error
      this.user = data.user
    }
  }
})

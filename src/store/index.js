import Vue from 'vue'
import Vuex from 'vuex'
import { sendChatMessage, clearChatSession } from '../services/apiFunctions'

Vue.use(Vuex)

let nextId = 1

const makeConversation = () => ({
  id: nextId++,
  title: 'New Chat',
  messages: []
})

export default new Vuex.Store({
  state: {
    conversations: [makeConversation()],
    activeId: 1,
    isLoading: false,
    errorMsg: '',
    isDark: true
  },

  getters: {
    conversations: (s) => s.conversations,
    activeConversation: (s) => s.conversations.find(c => c.id === s.activeId) || s.conversations[0],
    messages: (s, g) => g.activeConversation ? g.activeConversation.messages : [],
    isLoading: (s) => s.isLoading,
    errorMsg: (s) => s.errorMsg,
    isDark: (s) => s.isDark,
    activeId: (s) => s.activeId
  },

  mutations: {
    ADD_MESSAGE(state, { id, message }) {
      const conv = state.conversations.find(c => c.id === id)
      if (conv) {
        conv.messages.push(message)
        // Auto-title from first user message
        if (conv.messages.length === 1 && message.role === 'user') {
          conv.title = message.content.slice(0, 30) + (message.content.length > 30 ? '…' : '')
        }
      }
    },
    SET_LOADING(state, val) { state.isLoading = val },
    SET_ERROR(state, msg) { state.errorMsg = msg },
    CLEAR_MESSAGES(state, id) {
      const conv = state.conversations.find(c => c.id === id)
      if (conv) { conv.messages = []; conv.title = 'New Chat' }
      state.errorMsg = ''
    },
    ADD_CONVERSATION(state, conv) {
      state.conversations.unshift(conv)
      state.activeId = conv.id
    },
    SET_ACTIVE(state, id) { state.activeId = id },
    CLEAR_ALL(state) {
      state.conversations = [makeConversation()]
      state.activeId = state.conversations[0].id
      state.errorMsg = ''
    },
    TOGGLE_THEME(state) { state.isDark = !state.isDark }
  },

  actions: {
    async sendMessage({ commit, state }, text) {
      const id = state.activeId
      commit('ADD_MESSAGE', { id, message: { role: 'user', content: text } })
      commit('SET_LOADING', true)
      commit('SET_ERROR', '')

      try {
        const res = await sendChatMessage(text)
        commit('ADD_MESSAGE', { id, message: { role: 'assistant', content: res.data.response } })
      } catch (err) {
        commit('SET_ERROR', err.message || 'Something went wrong. Please try again.')
      } finally {
        commit('SET_LOADING', false)
      }
    },

    newChat({ commit }) {
      commit('ADD_CONVERSATION', makeConversation())
    },

    setActive({ commit }, id) {
      commit('SET_ACTIVE', id)
    },

    async clearChat({ commit, state }) {
      try { await clearChatSession() } catch (_) { /* ignore */ }
      commit('CLEAR_MESSAGES', state.activeId)
    },

    clearAll({ commit }) {
      commit('CLEAR_ALL')
    },

    toggleTheme({ commit }) {
      commit('TOGGLE_THEME')
    }
  }
})

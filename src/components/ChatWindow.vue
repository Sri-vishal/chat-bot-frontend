<template>
  <div class="chat-window">
    <ChatHeader @clear="clearChat" />

    <div class="chat-body" ref="chatBody">
      <!-- Empty state -->
      <transition name="fade">
        <div v-if="messages.length === 0" class="chat-empty">
          <div class="chat-empty__icon">💬</div>
          <h2 class="chat-empty__title">Start a conversation</h2>
          <p class="chat-empty__subtitle">Ask me anything and I'll do my best to help.</p>
          <div class="chat-empty__suggestions">
            <!-- Skeleton loader -->
            <template v-if="suggestionsLoading">
              <div class="suggestion-skeleton" v-for="n in 3" :key="'sk-' + n"></div>
            </template>
            <!-- Actual chips -->
            <template v-else>
              <button
                v-for="s in suggestions"
                :key="s"
                class="suggestion-chip"
                @click="sendFromSuggestion(s)"
              >{{ s }}</button>
            </template>
          </div>
        </div>
      </transition>

      <!-- Messages -->
      <div class="messages-list">
        <ChatMessage
          v-for="(msg, index) in messages"
          :key="index"
          :message="msg"
        />

        <!-- Typing indicator -->
        <transition name="fade-slide">
          <div v-if="isLoading" class="typing-indicator">
            <div class="message-avatar">🤖</div>
            <div class="typing-bubble">
              <span class="dot"></span>
              <span class="dot"></span>
              <span class="dot"></span>
            </div>
          </div>
        </transition>
      </div>

      <!-- Error banner -->
      <transition name="fade">
        <div v-if="errorMsg" class="error-banner">
          <span>⚠️ {{ errorMsg }}</span>
          <button @click="dismissError" class="error-close">✕</button>
        </div>
      </transition>
    </div>

    <ChatInput :isLoading="isLoading" @send="handleSend" />
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import ChatHeader from './ChatHeader.vue';
import ChatMessage from './ChatMessage.vue';
import ChatInput from './ChatInput.vue';
import { getSuggestions } from '../services/apiFunctions';

export default {
  name: 'ChatWindow',
  components: { ChatHeader, ChatMessage, ChatInput },

  data() {
    return {
      suggestions: [],
      suggestionsLoading: false
    };
  },

  computed: {
    ...mapGetters(['messages', 'isLoading', 'errorMsg'])
  },

  watch: {
    messages(val) {
      this.scrollToBottom();
      if (val.length === 0) this.fetchSuggestions();
    },
    isLoading(val) { if (!val) this.scrollToBottom(); }
  },

  mounted() {
    this.fetchSuggestions();
  },

  methods: {
    ...mapActions(['sendMessage', 'clearChat']),

    async handleSend(text) { await this.sendMessage(text); },
    sendFromSuggestion(text) { this.sendMessage(text); },
    dismissError() { this.$store.commit('SET_ERROR', ''); },

    async fetchSuggestions() {
      this.suggestionsLoading = true;
      this.suggestions = [];
      try {
        const res = await getSuggestions();
        this.suggestions = res.data.suggestions;
      } catch (_) {
        this.suggestions = [
          'What can you help me with?',
          'Tell me a fun fact 🎲',
          'How does AI work?'
        ];
      } finally {
        this.suggestionsLoading = false;
      }
    },

    scrollToBottom() {
      this.$nextTick(() => {
        const el = this.$refs.chatBody;
        if (el) el.scrollTop = el.scrollHeight;
      });
    }
  }
};
</script>

<style scoped>
.chat-window {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: var(--chat-bg);
  transition: background 0.3s ease;
}

/* ── Chat body ── */
.chat-body {
  flex: 1;
  overflow-y: auto;
  padding: 24px 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  scrollbar-width: thin;
  scrollbar-color: var(--border) transparent;
}

.chat-body::-webkit-scrollbar { width: 5px; }
.chat-body::-webkit-scrollbar-track { background: transparent; }
.chat-body::-webkit-scrollbar-thumb { background: var(--border); border-radius: 10px; }

/* ── Empty state ── */
.chat-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
  animation: fadeIn 0.5s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to   { opacity: 1; transform: translateY(0); }
}

.chat-empty__icon {
  font-size: 3.5rem;
  margin-bottom: 16px;
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50%       { transform: translateY(-8px); }
}

.chat-empty__title {
  font-size: 1.3rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px;
}

.chat-empty__subtitle {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin: 0 0 28px;
}

.chat-empty__suggestions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
}

/* ── Suggestion skeleton loader ── */
.suggestion-skeleton {
  height: 36px;
  width: 160px;
  border-radius: 20px;
  background: linear-gradient(
    90deg,
    var(--chip-bg) 25%,
    var(--chip-hover) 50%,
    var(--chip-bg) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.4s ease-in-out infinite;
}

.suggestion-skeleton:nth-child(2) { width: 130px; animation-delay: 0.15s; }
.suggestion-skeleton:nth-child(3) { width: 150px; animation-delay: 0.3s; }

@keyframes shimmer {
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.suggestion-chip {
  padding: 8px 18px;
  background: var(--chip-bg);
  border: 1px solid var(--chip-border);
  color: var(--accent-light);
  border-radius: 20px;
  font-size: 0.82rem;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s ease;
}

.suggestion-chip:hover {
  background: var(--chip-hover);
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px var(--accent-glow);
}

/* ── Messages list ── */
.messages-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

/* ── Typing indicator ── */
.typing-indicator {
  display: flex;
  align-items: flex-end;
  gap: 10px;
}

.typing-bubble {
  display: flex;
  align-items: center;
  gap: 5px;
  background: var(--bubble-ai-bg);
  border: 1px solid var(--border);
  border-radius: 16px;
  border-bottom-left-radius: 4px;
  padding: 14px 18px;
}

.dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: var(--text-muted);
  animation: bounce 1.2s ease-in-out infinite;
}
.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes bounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30%            { transform: translateY(-6px); opacity: 1; }
}

.message-avatar {
  width: 36px; height: 36px;
  border-radius: 50%;
  background: var(--bubble-ai-bg);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  flex-shrink: 0;
}

/* ── Error banner ── */
.error-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  background: rgba(239,68,68,0.1);
  border: 1px solid rgba(239,68,68,0.25);
  border-radius: 10px;
  color: #fca5a5;
  font-size: 0.85rem;
}

.error-close {
  background: none; border: none;
  color: #fca5a5; cursor: pointer;
  font-size: 0.85rem; padding: 0;
  opacity: 0.7; transition: opacity 0.2s;
}
.error-close:hover { opacity: 1; }

/* ── Transitions ── */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter, .fade-leave-to { opacity: 0; }
.fade-slide-enter-active { transition: all 0.3s ease; }
.fade-slide-leave-active  { transition: all 0.2s ease; }
.fade-slide-enter         { opacity: 0; transform: translateY(8px); }
.fade-slide-leave-to      { opacity: 0; transform: translateY(-4px); }
</style>

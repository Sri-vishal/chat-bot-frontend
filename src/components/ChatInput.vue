<template>
  <div class="chat-input">
    <div class="input-wrapper">
      <textarea
        ref="inputRef"
        class="chat-input__field"
        v-model="inputText"
        placeholder="Type a message..."
        :disabled="isLoading"
        @keydown.enter.exact.prevent="handleSend"
        @input="autoResize"
      />
      <button
        class="chat-input__send-btn"
        :class="{ 'is-loading': isLoading, 'has-text': inputText.trim().length > 0 }"
        :disabled="isLoading || !inputText.trim()"
        @click="handleSend"
        title="Send message"
      >
        <span v-if="!isLoading">
          <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="22" y1="2" x2="11" y2="13"/>
            <polygon points="22 2 15 22 11 13 2 9 22 2"/>
          </svg>
        </span>
        <span v-else class="spinner"></span>
      </button>
    </div>
    <p class="chat-input__hint">Press <kbd>Enter</kbd> to send</p>
  </div>
</template>

<script>
export default {
  name: 'ChatInput',
  props: {
    isLoading: { type: Boolean, default: false }
  },
  data() {
    return { inputText: '' }
  },
  methods: {
    handleSend() {
      const text = this.inputText.trim()
      if (!text || this.isLoading) return
      this.$emit('send', text)
      this.inputText = ''
      this.$nextTick(() => {
        const el = this.$refs.inputRef
        if (el) { el.style.height = 'auto'; el.focus() }
      })
    },
    autoResize(e) {
      const el = e.target
      el.style.height = 'auto'
      el.style.height = Math.min(el.scrollHeight, 140) + 'px'
    }
  }
}
</script>

<style scoped>
.chat-input {
  padding: 14px 20px 10px;
  background: var(--chat-bg);
  border-top: 1px solid var(--border);
  flex-shrink: 0;
  transition: background 0.3s ease;
}

.input-wrapper {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  background: var(--input-bg);
  border: 1.5px solid var(--input-border);
  border-radius: 14px;
  padding: 10px 12px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.input-wrapper:focus-within {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-glow);
}

.chat-input__field {
  flex: 1;
  min-height: 24px;
  height: 24px;
  max-height: 140px;
  background: transparent;
  border: none;
  outline: none;
  color: var(--text-primary);
  font-size: 0.92rem;
  font-family: inherit;
  line-height: 1.5;
  resize: none;
  overflow-y: auto;
  scrollbar-width: thin;
  display: block;
}

.chat-input__field::placeholder { color: var(--text-muted); }
.chat-input__field:disabled { opacity: 0.5; cursor: not-allowed; }

.chat-input__send-btn {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  border-radius: 10px;
  border: none;
  background: rgba(99,102,241,0.15);
  color: rgba(99,102,241,0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: not-allowed;
  transition: all 0.2s ease;
}

.chat-input__send-btn.has-text {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: #fff;
  cursor: pointer;
  box-shadow: 0 3px 10px rgba(99,102,241,0.35);
}

.chat-input__send-btn.has-text:hover {
  transform: translateY(-1px) scale(1.05);
  box-shadow: 0 5px 16px rgba(99,102,241,0.45);
}
.chat-input__send-btn.has-text:active { transform: scale(0.97); }
.chat-input__send-btn:disabled:not(.is-loading) { opacity: 0.35; }
.chat-input__send-btn.is-loading { background: rgba(99,102,241,0.35); cursor: not-allowed; }

.spinner {
  width: 15px; height: 15px;
  border: 2px solid rgba(255,255,255,0.3);
  border-top-color: #fff;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
  display: inline-block;
}
@keyframes spin { to { transform: rotate(360deg); } }

.chat-input__hint {
  font-size: 0.68rem;
  color: var(--text-muted);
  opacity: 0.5;
  margin: 6px 0 0;
  text-align: center;
}
.chat-input__hint kbd {
  background: var(--input-bg);
  border: 1px solid var(--border);
  border-radius: 4px;
  padding: 1px 5px;
  font-size: 0.62rem;
  font-family: inherit;
}
</style>

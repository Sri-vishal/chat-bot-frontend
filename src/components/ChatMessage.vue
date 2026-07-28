<template>
  <div class="message-wrapper" :class="message.role === 'user' ? 'message-wrapper--user' : 'message-wrapper--ai'">
    <div class="message-avatar" v-if="message.role === 'assistant'">
      <span>🤖</span>
    </div>

    <div class="message-bubble" :class="message.role === 'user' ? 'bubble--user' : 'bubble--ai'">
      <p class="message-text">{{ message.content }}</p>
      <span class="message-time">{{ formattedTime }}</span>
    </div>

    <div class="message-avatar" v-if="message.role === 'user'">
      <span>👤</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ChatMessage',
  props: {
    message: {
      type: Object,
      required: true
    }
  },
  computed: {
    formattedTime() {
      return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  }
}
</script>

<style scoped>
.message-wrapper {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  animation: slideIn 0.3s ease forwards;
  opacity: 0;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.message-wrapper--user {
  flex-direction: row-reverse;
}

.message-wrapper--ai {
  flex-direction: row;
}

.message-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--bubble-ai-bg);
  border: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  flex-shrink: 0;
}

.message-bubble {
  max-width: 68%;
  padding: 12px 16px;
  border-radius: 16px;
  position: relative;
}

.bubble--user {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-bottom-right-radius: 4px;
  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.3);
}

.bubble--ai {
  background: var(--bubble-ai-bg);
  border: 1px solid var(--bubble-ai-border, var(--border));
  border-bottom-left-radius: 4px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}

.message-text {
  margin: 0 0 4px;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--text-primary);
  white-space: pre-wrap;
  word-break: break-word;
}

.bubble--user .message-text {
  color: #ffffff;
}

.message-time {
  font-size: 0.68rem;
  color: var(--text-muted);
  display: block;
  text-align: right;
}

.bubble--user .message-time {
  color: rgba(255, 255, 255, 0.6);
}
</style>

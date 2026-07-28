<template>
  <header class="chat-header">

    <!-- Left: conversation title -->
    <div class="chat-header__left">
      <div class="chat-header__icon-wrap">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      </div>
      <div class="chat-header__meta">
        <span class="chat-header__conv-title">{{ conversationTitle }}</span>
        <span class="chat-header__status">
          <span class="status-dot"></span>
          AI is online
        </span>
      </div>
    </div>

    <!-- Right: Clear button -->
    <button class="chat-header__clear-btn" @click="$emit('clear')" title="Clear current chat">
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="3 6 5 6 21 6"/>
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
        <path d="M10 11v6M14 11v6"/>
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/>
      </svg>
      Clear Chat
    </button>

  </header>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'ChatHeader',
  computed: {
    ...mapGetters(['activeConversation']),
    conversationTitle() {
      return this.activeConversation ? this.activeConversation.title : 'New Chat'
    }
  }
}
</script>

<style scoped>
.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 24px;
  background: var(--chat-header-bg);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 10;
  backdrop-filter: blur(12px);
  transition: background 0.3s ease;
}

/* ── Left block ── */
.chat-header__left {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.chat-header__icon-wrap {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--accent-glow);
  border: 1px solid var(--chip-border);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--accent);
  transition: background 0.2s;
}

.chat-header__icon-wrap:hover {
  background: var(--chip-hover);
}

.chat-header__meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.chat-header__conv-title {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 500px;
  letter-spacing: 0.1px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to   { opacity: 1; transform: translateY(0); }
}

.chat-header__status {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.72rem;
  color: var(--text-muted);
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  flex-shrink: 0;
  animation: pulse 2.2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.45); }
  50%       { box-shadow: 0 0 0 5px rgba(34, 197, 94, 0); }
}

/* ── Clear button ── */
.chat-header__clear-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  padding: 7px 15px;
  background: rgba(239, 68, 68, 0.08);
  color: #f87171;
  border: 1px solid rgba(239, 68, 68, 0.22);
  border-radius: 8px;
  font-size: 0.82rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  flex-shrink: 0;
}

.chat-header__clear-btn:hover {
  background: rgba(239, 68, 68, 0.16);
  border-color: rgba(239, 68, 68, 0.45);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(239, 68, 68, 0.18);
}

.chat-header__clear-btn:active {
  transform: translateY(0);
  box-shadow: none;
}
</style>

<template>
  <aside class="sidebar">
    <!-- Logo -->
    <div class="sidebar__logo">
      <span class="sidebar__logo-icon">🤖</span>
      <span class="sidebar__logo-text">CHAT BOT+</span>
    </div>

    <!-- New Chat -->
    <button class="sidebar__new-btn" @click="handleNewChat">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
      </svg>
      New chat
    </button>

    <!-- Conversations list -->
    <div class="sidebar__section-label">
      Your conversations
      <button class="sidebar__clear-all-btn" @click="handleClearAll" title="Clear all conversations">
        Clear All
      </button>
    </div>

    <div class="sidebar__list">
      <div
        v-for="conv in conversations"
        :key="conv.id"
        class="sidebar__item"
        :class="{ 'sidebar__item--active': conv.id === activeId }"
        @click="handleSelect(conv.id)"
      >
        <svg class="sidebar__item-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <span class="sidebar__item-title">{{ conv.title }}</span>
      </div>
    </div>

    <!-- Theme toggle at bottom -->
    <div class="sidebar__footer">
      <button class="sidebar__theme-btn" @click="handleToggleTheme" :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'">
        <span class="theme-toggle-track" :class="{ 'is-dark': isDark }">
          <span class="theme-toggle-thumb">{{ isDark ? '🌙' : '☀️' }}</span>
        </span>
        <span>{{ isDark ? 'Dark mode' : 'Light mode' }}</span>
      </button>
    </div>
  </aside>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'ChatSidebar',
  computed: {
    ...mapGetters(['conversations', 'activeId', 'isDark'])
  },
  methods: {
    ...mapActions(['newChat', 'setActive', 'clearAll', 'toggleTheme']),
    handleNewChat() { this.newChat() },
    handleSelect(id) { this.setActive(id) },
    handleClearAll() { this.clearAll() },
    handleToggleTheme() { this.toggleTheme() }
  }
}
</script>

<style scoped>
.sidebar {
  width: 260px;
  min-width: 260px;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px 12px;
  border-right: 1px solid var(--border);
  background: var(--sidebar-bg);
  transition: background 0.3s ease;
  overflow: hidden;
}

/* Logo */
.sidebar__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 8px 20px;
}
.sidebar__logo-icon { font-size: 1.5rem; }
.sidebar__logo-text {
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 1px;
  color: var(--text-primary);
}

/* New chat button */
.sidebar__new-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 10px 16px;
  background: var(--accent);
  color: #fff;
  border: none;
  border-radius: 10px;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s ease;
  margin-bottom: 20px;
}
.sidebar__new-btn:hover {
  filter: brightness(1.1);
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(99,102,241,0.4);
}
.sidebar__new-btn:active { transform: translateY(0); }

/* Section label row */
.sidebar__section-label {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: var(--text-muted);
  padding: 0 8px 8px;
}

.sidebar__clear-all-btn {
  background: none;
  border: none;
  font-size: 0.72rem;
  color: var(--accent);
  cursor: pointer;
  font-family: inherit;
  padding: 0;
  font-weight: 600;
  transition: opacity 0.2s;
}
.sidebar__clear-all-btn:hover { opacity: 0.7; }

/* Conversation list */
.sidebar__list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  scrollbar-width: thin;
  scrollbar-color: var(--border) transparent;
}

.sidebar__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 9px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s ease;
  min-width: 0;
}
.sidebar__item:hover { background: var(--item-hover); }
.sidebar__item--active {
  background: var(--item-active);
  color: var(--accent);
}
.sidebar__item--active .sidebar__item-icon { stroke: var(--accent); }

.sidebar__item-icon { flex-shrink: 0; stroke: var(--text-muted); }

.sidebar__item-title {
  font-size: 0.82rem;
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.sidebar__item--active .sidebar__item-title { color: var(--accent); font-weight: 500; }

/* Footer */
.sidebar__footer {
  padding-top: 16px;
  border-top: 1px solid var(--border);
  margin-top: 8px;
}

.sidebar__theme-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  background: none;
  border: none;
  cursor: pointer;
  font-family: inherit;
  font-size: 0.85rem;
  color: var(--text-secondary);
  padding: 8px;
  border-radius: 8px;
  transition: background 0.15s;
}
.sidebar__theme-btn:hover { background: var(--item-hover); }

.theme-toggle-track {
  width: 42px;
  height: 22px;
  border-radius: 11px;
  background: var(--border);
  position: relative;
  display: flex;
  align-items: center;
  transition: background 0.3s;
  flex-shrink: 0;
}
.theme-toggle-track.is-dark { background: var(--accent); }

.theme-toggle-thumb {
  position: absolute;
  left: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  transition: transform 0.3s ease;
  box-shadow: 0 1px 4px rgba(0,0,0,0.3);
}
.is-dark .theme-toggle-thumb { transform: translateX(20px); }
</style>

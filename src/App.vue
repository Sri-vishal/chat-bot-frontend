<template>
  <div id="app" :class="isDark ? 'theme-dark' : 'theme-light'">
    <div class="app-shell">
      <ChatSidebar />
      <ChatWindow />
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import ChatSidebar from './components/ChatSidebar.vue'
import ChatWindow from './components/ChatWindow.vue'

export default {
  name: 'App',
  components: { ChatSidebar, ChatWindow },
  computed: {
    ...mapGetters(['isDark'])
  }
}
</script>

<style>
/* ── Reset ── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { height: 100%; width: 100%; }
body {
  font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* ── Dark theme tokens ── */
.theme-dark {
  --bg:              #0b0f1a;
  --sidebar-bg:      #0f1320;
  --chat-bg:         #111827;
  --chat-header-bg:  rgba(15, 19, 32, 0.95);
  --input-bg:        rgba(255,255,255,0.05);
  --input-border:    rgba(255,255,255,0.1);
  --border:          rgba(255,255,255,0.08);
  --text-primary:    #e2e8f0;
  --text-secondary:  #cbd5e1;
  --text-muted:      #64748b;
  --accent:          #6366f1;
  --accent-light:    #a5b4fc;
  --accent-glow:     rgba(99,102,241,0.15);
  --chip-bg:         rgba(99,102,241,0.1);
  --chip-border:     rgba(99,102,241,0.25);
  --chip-hover:      rgba(99,102,241,0.2);
  --bubble-ai-bg:    rgba(255,255,255,0.05);
  --item-hover:      rgba(255,255,255,0.05);
  --item-active:     rgba(99,102,241,0.12);
  background: var(--bg);
  color: var(--text-primary);
  transition: background 0.3s ease, color 0.3s ease;
}

/* ── Light theme tokens ── */
.theme-light {
  --bg:              #eef0f7;
  --sidebar-bg:      #ffffff;
  --chat-bg:         #f5f6fb;
  --chat-header-bg:  rgba(255,255,255,0.98);
  --input-bg:        #ffffff;
  --input-border:    #c7cde0;
  --border:          #d4d9ec;
  --text-primary:    #0f172a;
  --text-secondary:  #1e293b;
  --text-muted:      #64748b;
  --text-time:       #64748b;
  --accent:          #6366f1;
  --accent-light:    #4f46e5;
  --accent-glow:     rgba(99,102,241,0.15);
  --chip-bg:         rgba(99,102,241,0.08);
  --chip-border:     rgba(99,102,241,0.25);
  --chip-hover:      rgba(99,102,241,0.16);
  --bubble-ai-bg:    #ffffff;
  --bubble-ai-border: #d4d9ec;
  --bubble-ai-text:  #0f172a;
  --bubble-user-text:#ffffff;
  --item-hover:      #ebebf8;
  --item-active:     #e0e0fa;
  background: var(--bg);
  color: var(--text-primary);
  transition: background 0.3s ease, color 0.3s ease;
}

/* ── App shell ── */
#app {
  height: 100vh;
  width: 100vw;
  display: flex;
}

.app-shell {
  display: flex;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: var(--chat-bg);
  transition: background 0.3s ease;
}

/* ChatWindow must fill its column */
.app-shell > *:last-child {
  flex: 1;
  min-width: 0;
}

/* ── Global scrollbar ── */
::-webkit-scrollbar { width: 5px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: var(--border); border-radius: 10px; }
</style>

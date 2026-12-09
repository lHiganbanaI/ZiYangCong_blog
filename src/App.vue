<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const open = ref(false)

const nav = [
  { to: '/', label: '首页', icon: '⌂' },
  { to: '/badminton', label: '羽毛球', icon: '◆' },
  { to: '/idv', label: '第五人格', icon: '◆' },
  { to: '/files', label: '文件小站', icon: '▣' },
]

const currentLabel = computed(() => nav.find((n) => n.to === route.path)?.label ?? '首页')
</script>

<template>
  <div class="site">
    <header class="navbar">
      <div class="container nav-inner">
        <RouterLink to="/" class="nav-logo" @click="open = false">
          <span class="logo-mark">紫</span>
          <span class="logo-text">
            紫洋葱
            <span class="brand-sub">个人博客</span>
          </span>
        </RouterLink>

        <span class="nav-status">
          <i class="status-dot"></i>{{ currentLabel }}
        </span>

        <button class="nav-toggle" aria-label="打开菜单" @click="open = !open">
          {{ open ? '✕' : '≡' }}
        </button>

        <nav class="nav-links" :class="{ open }">
          <RouterLink
            v-for="item in nav"
            :key="item.to"
            :to="item.to"
            class="nav-link"
            :class="{ active: route.path === item.to }"
            @click="open = false"
          >
            <span class="nav-icon">{{ item.icon }}</span>{{ item.label }}
          </RouterLink>
        </nav>
      </div>
    </header>

    <main>
      <RouterView />
    </main>

    <footer class="site-footer">
      <div class="container">
        <p>© 2026 紫洋葱 · 个人博客</p>
        <p>羽毛球 · 第五人格 · 文件小站</p>
        <p class="footer-dim">Built with Vue 3 + Vite</p>
      </div>
    </footer>
  </div>
</template>

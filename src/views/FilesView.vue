<script setup>
import { groups } from '@/data/files'

const base = import.meta.env.BASE_URL
</script>

<template>
  <div>
    <section class="page-hero acc-blue">
      <div class="container">
        <div class="page-hero-icon">📁</div>
        <h1>文件小站</h1>
        <p class="page-hero-sub">存放我的一些常用文件，方便自己和朋友随时下载。</p>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="sec-title">HOW TO · <span class="cn">怎么放文件</span></h2>
        <div class="steps">
          <div class="step-item">
            <span class="step-num">1</span>
            <p>把文件复制到项目的 <code>public/files</code> 文件夹</p>
          </div>
          <div class="step-item">
            <span class="step-num">2</span>
            <p>打开 <code>src/data/files.js</code>，照着示例登记一行</p>
          </div>
          <div class="step-item">
            <span class="step-num">3</span>
            <p>刷新页面，文件就出现在下方列表里</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="sec-title">SAVES · <span class="cn">文件列表</span></h2>
        <div v-for="g in groups" :key="g.name" class="file-group">
          <h3>▸ {{ g.name }}</h3>
          <a v-for="f in g.files" :key="f.path" class="file-row" :href="base + f.path" download>
            <span class="file-icon">📄</span>
            <div class="file-info">
              <div class="file-name">{{ f.name }}</div>
              <div class="file-meta">{{ f.size }} · {{ f.date }}</div>
              <div class="file-desc">{{ f.desc }}</div>
            </div>
            <span class="btn-dl">⬇ 下载</span>
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="tip-box">💡 提示：文件直接放进 <code>public/files</code> 文件夹即可，文件名建议用英文或数字，避免链接兼容问题。</div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { tournament, team, schedule, reports } from '@/data/idv'
</script>

<template>
  <div>
    <section class="page-hero acc-red">
      <div class="container">
        <div class="page-hero-icon">🎭</div>
        <h1>{{ tournament.name }}</h1>
        <p class="page-hero-sub">{{ tournament.intro }}</p>
        <div style="margin-top: 22px">
          <a :href="tournament.officialSite" target="_blank" rel="noopener" class="btn-px">
            🌐 访问联合官网
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="announce">{{ tournament.announcement }}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="sec-title">SQUAD · <span class="cn">{{ team.name }} 阵容</span></h2>
        <p class="muted" style="margin-bottom: 18px">赛季：<span class="glow-pink">{{ team.slogan }}</span></p>
        <div class="grid-auto">
          <div v-for="(m, i) in team.members" :key="m.character" class="card team-card">
            <span class="member-level">{{ m.level }}</span>
            <div class="avatar">{{ ['🧭', '🌸', '💉', '⚡', '🦋'][i % 5] }}</div>
            <div class="member-role">{{ m.role }}</div>
            <div class="member-name">{{ m.name }}</div>
            <div class="member-char">{{ m.character }}</div>
            <div class="member-ability">绝活：{{ m.ability }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="sec-title">SCHEDULE · <span class="cn">赛程 · {{ tournament.season }}</span></h2>
        <div class="table-wrap">
          <table class="table">
            <thead>
              <tr><th>日期</th><th>时间</th><th>阶段</th><th>对手</th><th>比分</th><th>结果</th></tr>
            </thead>
            <tbody>
              <tr v-for="m in schedule" :key="m.date + m.opponent">
                <td class="mono">{{ m.date }}</td>
                <td>{{ m.time }}</td>
                <td>{{ m.stage }}</td>
                <td>{{ m.opponent }}</td>
                <td class="mono">{{ m.score }}</td>
                <td>
                  <span class="badge" :class="m.result">
                    {{ m.result === 'win' ? '胜' : m.result === 'lose' ? '负' : '待战' }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <h2 class="sec-title">REPORTS · <span class="cn">赛事战报</span></h2>
        <div class="grid-auto">
          <div v-for="r in reports" :key="r.title" class="card report-card">
            <div class="report-date">{{ r.date }}</div>
            <div class="report-title">{{ r.title }}</div>
            <div class="report-summary">{{ r.summary }}</div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="tip-box">💡 想改内容？打开 <code>src/data/idv.js</code> 直接编辑，刷新页面即可生效。</div>
      </div>
    </section>
  </div>
</template>

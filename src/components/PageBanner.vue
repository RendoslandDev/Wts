<script setup lang="ts">
defineProps<{ title: string; text: string }>();
</script>

<template>
  <section class="banner">
    <svg viewBox="0 0 600 300" preserveAspectRatio="xMaxYMid meet" aria-hidden="true">
      <path class="road" d="M40 270C200 270 130 150 300 150S420 40 540 50" />
      <path class="lane" d="M40 270C200 270 130 150 300 150S420 40 540 50" />
      <circle cx="40" cy="270" r="16" />
      <circle cx="540" cy="50" r="24" />
    </svg>
    <div class="wrap">
      <h1>{{ title }}</h1>
      <p>{{ text }}</p>
    </div>
  </section>
</template>

<style scoped>
@import url("https://fonts.googleapis.com/css2?family=Montserrat:wght@400..800&display=swap");
@font-face {
  font-family: "Le Murmure";
  src: url("/fonts/LeMurmure-Regular.woff2") format("woff2");
  font-display: swap;
}

.banner {
  position: relative;
  overflow: hidden;
  background: #dc7a33;
  color: #0f1d38;
  font-family: "Montserrat", system-ui, sans-serif;
}
svg {
  position: absolute;
  top: 0;
  right: 0;
  width: 60%;
  height: 100%;
  fill: #fff;
  stroke: #0f1d38;
  stroke-width: 8;
}
.road { fill: none; stroke-width: 34; }
.lane { fill: none; stroke: #fff; stroke-width: 3; stroke-dasharray: 14 12; }

.wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  box-sizing: border-box;
  max-width: 1240px;
  min-height: 420px;
  margin-inline: auto;
  padding: 64px clamp(20px, 4vw, 32px) 48px;
}
h1 {
  max-width: 9ch;
  margin: 0;
  font-family: "Le Murmure", "Montserrat", sans-serif;
  font-size: clamp(72px, 13vw, 170px);
  font-weight: 400;
  line-height: 0.9;
}
p {
  max-width: 420px;
  margin: 20px 0 0;
  font-size: 18px;
  font-weight: 600;
  line-height: 1.6;
}

/* on phones the route sits above the title */
@media (max-width: 700px) {
  svg { width: 100%; height: 150px; }
  .wrap { padding-top: 170px; min-height: 0; }
}
</style>
<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

const emit = defineEmits<{ done: [] }>();
const leaving = ref(false);
let timers: number[] = [];

const finish = () => emit("done");

onMounted(() => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const length = reduced ? 600 : 3000;
  timers = [
    window.setTimeout(() => (leaving.value = true), length - 500),
    window.setTimeout(finish, length),
  ];
});
onUnmounted(() => timers.forEach((timer) => window.clearTimeout(timer)));
</script>

<template>
  <div class="splash" :class="{ leaving }" role="status" aria-label="Loading Western Transport Service">
    <span class="blob one" aria-hidden="true"></span>
    <span class="blob two" aria-hidden="true"></span>

    <div class="content">
      <svg class="mark" viewBox="0 -20 907 770" aria-hidden="true">
        <path transform="translate(0 730) scale(1 -1)" d="M0 730 122 0H150L145 219H134L124 419L84 730ZM145 219 122 0H150L214 730H185ZM197 730 181 489H200L262 0H290L294 219H283L264 419L234 730ZM294 219 262 0H290L418 730H328Z" />
        <path transform="translate(418 730) scale(1 -1)" d="M83 730V0H158V730ZM0 665H241V730H0Z" />
        <path transform="translate(664 730) scale(1 -1)" d="M110 -10C51 -10 23 21 23 83C23 147 25 220 34 275H106C61 189 42 127 42 95C42 66 61 58 110 58C143 58 151 78 151 104C151 236 18 470 18 614C18 703 71 740 134 740C186 740 211 709 211 647C211 609 211 533 200 465H134C179 574 192 610 192 637C192 664 176 672 134 672C101 672 93 652 93 626C93 513 226 229 226 113C226 27 173 -10 110 -10Z" />
      </svg>

      <p class="name">Western Transport Service</p>

      <svg class="stroke" viewBox="0 0 300 30" aria-hidden="true">
        <path pathLength="1" d="M8 20C70 6 150 26 292 10" />
      </svg>
    </div>

    <button class="skip" type="button" @click="finish">Skip</button>
  </div>
</template>

<style scoped>
.splash {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  overflow: hidden;
  padding: 24px;
  background: #f3ecdd;
  color: #0b1528;
  text-align: center;
  transition: opacity 0.5s;
}

.leaving {
  opacity: 0;
}

/* soft paint washes in opposite corners */
.blob {
  position: absolute;
  width: 60vmax;
  height: 60vmax;
  border-radius: 50%;
  opacity: 0.35;
  animation: bloom 2.4s ease-out both;
}

.one {
  top: -30vmax;
  left: -20vmax;
  background: radial-gradient(circle, #1f4d8a, transparent 68%);
}

.two {
  right: -20vmax;
  bottom: -30vmax;
  background: radial-gradient(circle, #dc7a33, transparent 68%);
}

.content {
  position: relative;
  display: grid;
  justify-items: center;
  gap: 20px;
}

/* logo is revealed from left to right */
.mark {
  width: min(220px, 55vw);
  fill: currentColor;
  animation: reveal 1.1s ease-out both;
}

.name {
  margin: 0;
  font-family: Georgia, serif;
  font-size: clamp(24px, 5vw, 42px);
  animation: rise 0.8s 0.8s ease-out both;
}

.stroke {
  width: min(320px, 70vw);
  fill: none;
  stroke: #dc7a33;
  stroke-width: 10;
  stroke-linecap: round;
}

.stroke path {
  stroke-dasharray: 1;
  animation: paint 1.2s 1.2s ease-in-out both;
}

.skip {
  position: absolute;
  right: 20px;
  bottom: 20px;
  padding: 8px 18px;
  border: 1px solid currentColor;
  border-radius: 999px;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

.skip:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}

@keyframes reveal {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
}

@keyframes rise {
  from { opacity: 0; transform: translateY(14px); }
}

@keyframes paint {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}

@keyframes bloom {
  from { opacity: 0; transform: scale(0.4); }
}

@media (prefers-reduced-motion: reduce) {
  .splash { transition: none; }
  .blob, .mark, .name, .stroke path { animation: none; }
}
</style>
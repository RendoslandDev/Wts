<script setup lang="ts">
import { computed, onMounted, ref, watchEffect } from "vue";

const emit = defineEmits<{ navigate: [id: string] }>();

interface Card {
  title: string;
  text: string;
  src?: string; // optional photo
}
interface Slide {
  title: string;
  text: string;
  cards: [Card, Card];
}

// Edit these to match your business
const slides: Slide[] = [
  {
    title: "Getting your staff to work",
    text: "Staff busing planned around your shifts.",
    cards: [
      { title: "Staff busing", text: "Regular routes for teams." },
      { title: "Short transfers", text: "Point-to-point trips." },
    ],
  },
  {
    title: "Vehicles when you need them",
    text: "Rental for projects, events and business travel.",
    cards: [
      { title: "Vehicle rental", text: "Choose what fits the job." },
      { title: "Events", text: "Move guests together." },
    ],
  },
  {
    title: "Capaign: No Work Is Completed, Untill the place clean",
    text: "Rental for projects, events and business travel.",
    cards: [
      { title: "Vehicle rental", text: "Choose what fits the job." },
      { title: "Events", text: "Move guests together." },
    ],
  },
  {
    title: "Safety comes with every trip",
    text: "Checked vehicles and prepared drivers.",
    cards: [
      {
        title: "Vehicle checks",
        text: "Inspected before departure.",
        src: "/sol.JPG",
      },
      { title: "Driver training", text: "Ongoing and practical." },
    ],
  },
];

const index = ref(0);
const playing = ref(true);
const held = ref(false); // true while hovered or focused
const slide = computed(() => slides[index.value]!);

const go = (step: number) => {
  index.value = (index.value + step + slides.length) % slides.length;
};

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    playing.value = false;
  }
});

watchEffect((onCleanup) => {
  index.value; // restart the timer after every slide change
  if (!playing.value || held.value) return;
  const timer = setTimeout(() => go(1), 6000);
  onCleanup(() => clearTimeout(timer));
});
</script>

<template>
  <section
    id="intro"
    class="hero"
    :class="{ still: !playing }"
    aria-roledescription="carousel"
    aria-label="Highlights"
    @mouseenter="held = true"
    @mouseleave="held = false"
    @focusin="held = true"
    @focusout="held = false"
  >
    <svg
      class="paint"
      viewBox="0 0 1440 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <!-- roughens edges so strokes look like a dry brush -->
        <filter id="brush" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.012 0.09"
            numOctaves="3"
            seed="7"
          />
          <feDisplacementMap in="SourceGraphic" scale="45" />
        </filter>
      </defs>
      <g filter="url(#brush)">
        <path
          class="s1"
          pathLength="1"
          d="M-60 520C220 200 430 180 650 390S1110 620 1500 250"
        />
        <path
          class="s2"
          pathLength="1"
          d="M-40 610C260 330 470 300 700 480S1150 650 1490 410"
        />
        <path class="s3" pathLength="1" d="M80 130C330 20 560 60 760 170" />
        <path class="s4" pathLength="1" d="M930 90C1100 30 1260 60 1420 150" />
      </g>
    </svg>

    <Transition name="fade" mode="out-in">
      <div :key="index" class="slide" :aria-live="playing ? 'off' : 'polite'">
        <div>
          <h1>{{ slide.title }}</h1>
          <p>{{ slide.text }}</p>
          <button
            class="cta"
            type="button"
            @click="emit('navigate', 'contact')"
          >
            Contact us
          </button>
        </div>
        <div class="cards">
          <article v-for="card in slide.cards" :key="card.title">
            <img v-if="card.src" :src="card.src" alt="" />
            <h2>{{ card.title }}</h2>
            <p>{{ card.text }}</p>
          </article>
        </div>
      </div>
    </Transition>

    <button
      class="arrow prev"
      type="button"
      aria-label="Previous slide"
      @click="go(-1)"
    >
      ‹
    </button>
    <button
      class="arrow next"
      type="button"
      aria-label="Next slide"
      @click="go(1)"
    >
      ›
    </button>
    <button class="pause" type="button" @click="playing = !playing">
      {{ playing ? "Pause" : "Play" }}
    </button>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: grid;
  align-items: center;
  min-height: calc(100vh - 73px);
  overflow: hidden;
  background:
    repeating-linear-gradient(
      0deg,
      rgba(90, 70, 40, 0.05) 0 1px,
      transparent 1px 4px
    ),
    repeating-linear-gradient(
      90deg,
      rgba(90, 70, 40, 0.05) 0 1px,
      transparent 1px 4px
    ),
    #f3ecdd;
  color: #0b1528;
}

.paint {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  fill: none;
  stroke-linecap: round;
}

.paint path {
  stroke-dasharray: 1;
  animation:
    paint 2.4s ease-out both,
    sway 9s ease-in-out 2.4s infinite alternate;
}

.s1 {
  stroke: #0e4183;
  stroke-width: 110;
  opacity: 0.35;
}
.s2 {
  stroke: #dc7a33;
  stroke-width: 62;
  opacity: 0.55;
}
.s3 {
  stroke: #5c8a4e;
  stroke-width: 80;
  opacity: 0.35;
}
.s4 {
  stroke: #e4b73f;
  stroke-width: 70;
  opacity: 0.5;
}

@keyframes paint {
  from {
    stroke-dashoffset: 1;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@keyframes sway {
  to {
    transform: translate(18px, -14px);
  }
}

.still .paint path {
  animation-play-state: paused;
}

.slide {
  position: relative;
  display: grid;
  grid-template-columns: 1.6fr 1fr;
  gap: 48px;
  align-items: center;
  width: 100%;
  max-width: 1240px;
  margin: 0 auto;
  padding: 56px 88px 72px;
}

h1 {
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(36px, 5.5vw, 68px);
  font-weight: 700;
  line-height: 1.08;
}

.slide p {
  margin-top: 12px;
}

.cta {
  margin-top: 28px;
  padding: 12px 24px;
  border: 0;
  border-radius: 999px;
  background: #0b1528;
  color: #f3ecdd;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
}

.cards {
  display: grid;
  gap: 20px;
}

article {
  min-height: 160px;
  padding: 24px;
  border: 2px solid #0b1528;
  border-radius: 4px 18px 6px 14px;
  background: rgba(255, 252, 244, 0.9);
  box-shadow: 7px 7px 0 rgba(11, 21, 40, 0.18);
}

article img {
  width: 100%;
  height: 120px;
  margin-bottom: 12px;
  border-radius: 8px;
  object-fit: cover;
}

h2 {
  font-size: 20px;
  font-weight: 600;
}

.arrow,
.pause {
  position: absolute;
  border: 1px solid currentColor;
  background: #f3ecdd;
  color: inherit;
  cursor: pointer;
}

.arrow {
  top: 50%;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  font-size: 26px;
  transform: translateY(-50%);
}

.prev {
  left: 20px;
}

.next {
  right: 20px;
}

.pause {
  right: 20px;
  bottom: 16px;
  padding: 6px 14px;
  border-radius: 999px;
}

button:focus-visible {
  outline: 2px solid #0b1528;
  outline-offset: 3px;
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.4s,
    transform 0.4s;
}

.fade-enter-from {
  opacity: 0;
  transform: translateX(32px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateX(-32px);
}

@media (max-width: 800px) {
  .slide {
    grid-template-columns: 1fr;
    padding: 40px 24px 130px;
  }

  .arrow {
    top: auto;
    bottom: 16px;
    transform: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  .paint path {
    animation: none;
  }

  .fade-enter-active,
  .fade-leave-active {
    transition: none;
  }
}
</style>

<script setup lang="ts">
import type { Directive } from "vue";
import PageBanner from "../components/PageBanner.vue";
import { startingDate } from "../data/services";

// fade sections in as they scroll into view
const vReveal: Directive<HTMLElement> = {
  mounted(el) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("hidden");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        el.classList.remove("hidden");
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
  },
};

const image = ""; // e.g. "/about.jpg" (file in public/)
const journey = [
  {
    when: String(startingDate.getFullYear()),
    title: "Where we started",
    text: "Add how and where the company began.",
  },
  {
    when: "Year",
    title: "Growing the fleet",
    text: "Add a milestone, such as new vehicles or services.",
  },
  {
    when: "Today",
    title: "Where we are now",
    text: "Add your team, locations and customers today.",
  },
];
const stats = [
  { value: "00", label: "Team members" },
  { value: "00", label: "Vehicles" },
  { value: "00", label: "Locations" },
];
const safety = ["Quality", "Health", "Safety", "Environment", "Security"];
</script>

<template>
  <div class="about">
    <PageBanner
      title="About us"
      text="Add one sentence about who you are and what you move."
    />

    <section v-reveal class="wrap split">
      <img v-if="image" :src="image" alt="Our fleet and team" class="photo" />
      <div v-else class="photo">Photo: your fleet</div>
      <div>
        <h2>Our story</h2>
        <p>
          Add two or three sentences about your company, based in Tarkwa, Ghana.
        </p>
        <p>Add what customers can count on when they travel with you.</p>
      </div>
    </section>

    <!-- painted voyage: a truck on the road, with workshop gears -->
    <svg
      class="scene"
      viewBox="0 0 1200 380"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Painting of a truck travelling through hills"
    >
      <defs>
        <filter id="paint" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02 0.06"
            numOctaves="3"
            seed="4"
          />
          <feDisplacementMap in="SourceGraphic" scale="18" />
        </filter>
      </defs>
      <g filter="url(#paint)">
        <circle cx="950" cy="90" r="55" fill="#e4a33f" />
        <path
          d="M0 260Q180 120 380 230T760 210T1200 190V380H0Z"
          fill="#9aab8a"
        />
        <path d="M0 300Q250 210 520 280T1200 260V380H0Z" fill="#5f7d70" />
        <path d="M-20 340H1220" stroke="#35373a" stroke-width="64" />
      </g>
      <path class="lane" d="M0 340H1200" />

      <g
        v-for="(gear, i) in [
          [150, 90, 42],
          [222, 122, 27],
        ]"
        :key="i"
        :transform="`translate(${gear[0]} ${gear[1]})`"
      >
        <g class="gear" :class="{ back: i }">
          <circle
            :r="gear[2]"
            fill="none"
            stroke="#4a4d50"
            stroke-width="14"
            stroke-dasharray="11 11"
          />
          <circle :r="(gear[2] ?? 0) - 9" fill="#4a4d50" />
          <circle r="8" fill="#ecebe7" />
        </g>
      </g>

      <g class="truck">
        <g filter="url(#paint)">
          <rect x="0" y="232" width="170" height="78" rx="6" fill="#dc7a33" />
          <path d="M178 250h46l26 30v30h-72Z" fill="#2f5d86" />
        </g>
        <path d="M188 258h31l18 21h-49Z" fill="#dbe7ee" />
        <g
          v-for="x in [34, 82, 214]"
          :key="x"
          :transform="`translate(${x} 316)`"
        >
          <g class="wheel">
            <circle r="19" fill="#222" />
            <path d="M-11 0H11M0-11V11" stroke="#ecebe7" stroke-width="4" />
          </g>
        </g>
      </g>
    </svg>

    <section v-reveal class="wrap">
      <h2>Our journey</h2>
      <ol>
        <li v-for="step in journey" :key="step.title">
          <strong>{{ step.when }}</strong>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <section v-reveal class="band">
      <div class="wrap stats">
        <p v-for="s in stats" :key="s.label">
          <strong>{{ s.value }}</strong
          >{{ s.label }}
        </p>
      </div>
    </section>

    <section v-reveal class="wrap split">
      <div>
        <h2>Quality and safety</h2>
        <p>
          Add your policy in plain words: checks, training and how you respond
          to incidents.
        </p>
      </div>
      <ul>
        <li v-for="(item, i) in safety" :key="item" :style="{ '--i': i }">
          {{ item }}
        </li>
      </ul>
    </section>
  </div>
</template>

<style scoped>
.about {
  background: #ecebe7;
  color: #3f4245;
  line-height: 1.7;
}
.wrap {
  max-width: 1240px;
  margin: 0 auto;
  padding: 72px 32px;
  transition:
    opacity 0.8s,
    transform 0.8s;
}
.hidden {
  opacity: 0;
  transform: translateY(32px);
}
.band {
  transition:
    opacity 0.8s,
    transform 0.8s;
}
h2 {
  margin-bottom: 24px;
  color: #26282a;
  font-size: clamp(30px, 4vw, 46px);
  font-weight: 300;
}
p + p {
  margin-top: 12px;
}
.split {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr));
  gap: 48px;
  align-items: center;
}
.photo {
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: #d8d7d1;
  border-radius: 4px;
}

.scene {
  display: block;
  width: 100%;
  height: clamp(240px, 32vw, 420px);
}
.lane {
  stroke: #ecebe7;
  stroke-width: 4;
  stroke-dasharray: 34 26;
  animation: lane 1s linear infinite;
}
.truck {
  animation: voyage 14s linear infinite;
}
.wheel {
  animation: spin 0.8s linear infinite;
}
.gear {
  animation: spin 8s linear infinite;
}
.back {
  animation-duration: 5s;
  animation-direction: reverse;
}

ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr));
  gap: 32px;
  padding: 0;
  list-style: none;
}
ol li {
  padding-top: 20px;
  border-top: 3px solid #26282a;
}
ol strong {
  color: #b85f1f;
  font-size: 32px;
  font-weight: 300;
}
h3 {
  color: #26282a;
  font-size: 19px;
}

.band {
  background: #26282a;
  color: #ecebe7;
}
.stats {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-around;
  gap: 32px;
  padding-block: 40px;
  text-align: center;
}
.stats strong {
  display: block;
  font-size: 56px;
  font-weight: 300;
}

ul {
  padding: 0;
  list-style: none;
}
ul li {
  width: fit-content;
  min-width: 70%;
  margin-bottom: 10px;
  padding: 12px 24px;
  color: #fff;
  background: #2f5d86;
  border-radius: 4px 22px 8px 26px;
}
.split:not(.hidden) ul li {
  animation: brush 0.8s calc(var(--i) * 0.15s) both;
}
ul li:nth-child(2) {
  background: #5f7d70;
}
ul li:nth-child(3) {
  background: #b85f1f;
}
ul li:nth-child(4) {
  background: #6f6a5c;
}

@keyframes voyage {
  from {
    transform: translateX(-280px);
  }
  to {
    transform: translateX(1220px);
  }
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes lane {
  to {
    stroke-dashoffset: -60;
  }
}
@keyframes brush {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lane,
  .truck,
  .wheel,
  .gear,
  .split:not(.hidden) ul li {
    animation: none;
  }
  .truck {
    transform: translateX(460px);
  }
}
</style>

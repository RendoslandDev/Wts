<script setup lang="ts">
const emit = defineEmits<{ navigate: [id: string] }>();

interface Service {
  id: string;
  name: string;
  title: string;
  accent: string;
  paragraphs: string[];
  points: string[];
  image?: string; // e.g. "/services/busing.jpg" (file in public/services/)
}

const placeholderPoints = [
  "Add a key feature",
  "Add a second feature",
  "Add a third feature",
];

const services: Service[] = [
  {
    id: "busing",
    name: "Staff busing",
    title: "Dependable",
    accent: "Staff Transport",
    paragraphs: [
      "Describe your staff busing service: who it is for, the areas covered and the vehicles used.",
      "Describe how you plan routes and shifts, and how you keep passengers safe.",
    ],
    points: placeholderPoints,
  },
  {
    id: "rental",
    name: "Vehicle rental",
    title: "Flexible",
    accent: "Vehicle Rental",
    paragraphs: [
      "Describe the vehicles available, rental periods and whether drivers are included.",
      "Describe maintenance, inspection and what the customer needs to book.",
    ],
    points: placeholderPoints,
  },
  {
    id: "transfers",
    name: "Short transfers",
    title: "Quick & Easy",
    accent: "Short Transfers",
    paragraphs: [
      "Describe the kinds of trips you handle and how far you travel.",
      "Describe how to book and how much notice you need.",
    ],
    points: placeholderPoints,
  },
];

const advantages = [
  {
    title: "Timely service",
    text: "Add how you keep trips on schedule.",
    icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
  },
  {
    title: "Safety first",
    text: "Add your checks, training and safety practices.",
    icon: "M6 11h12v9H6ZM8 11V8a4 4 0 0 1 8 0v3",
  },
  {
    title: "Local knowledge",
    text: "Add the areas you serve and your experience there.",
    icon: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18",
  },
];

const phone = ""; // e.g. "+233..."; shows the "Call us" button

// scroll in script: the URL hash is already used to switch pages
const jump = (id: string) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
</script>

<template>
  <div class="services">
    <PageBanner
      title="Our Services"
      text="Add one sentence about the transport solutions you offer."
      @navigate="emit('navigate', $event)"
    />

    <nav class="tabs" aria-label="Services">
      <div class="wrap">
        <button
          v-for="s in services"
          :key="s.id"
          type="button"
          @click="jump(s.id)"
        >
          {{ s.name }}
        </button>
      </div>
    </nav>

    <div class="wrap">
      <section
        v-for="(s, i) in services"
        :id="s.id"
        :key="s.id"
        class="row"
        :class="{ flip: i % 2 }"
      >
        <div class="media">
          <img v-if="s.image" :src="s.image" :alt="s.name" />
          <span v-else>Photo: {{ s.name }}</span>
        </div>
        <div>
          <p class="badge">0{{ i + 1 }} — {{ s.name }}</p>
          <h2>
            {{ s.title }}<br /><em>{{ s.accent }}</em>
          </h2>
          <p v-for="text in s.paragraphs" :key="text" class="text">
            {{ text }}
          </p>
          <ul>
            <li v-for="point in s.points" :key="point">{{ point }}</li>
          </ul>
          <button
            class="btn"
            type="button"
            @click="emit('navigate', 'contact')"
          >
            → Request a quote
          </button>
        </div>
      </section>
    </div>

    <section class="advantage">
      <div class="wrap">
        <p class="badge">Our advantage</p>
        <h2>What Sets <em>Us Apart</em></h2>
        <div class="cards">
          <article v-for="a in advantages" :key="a.title">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path :d="a.icon" />
            </svg>
            <h3>{{ a.title }}</h3>
            <p>{{ a.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="cta">
      <div class="wrap">
        <div>
          <h2>Need a Transport Solution Tailored for You?</h2>
          <p>Contact our team and tell us about your trip.</p>
        </div>
        <div class="actions">
          <button
            class="btn"
            type="button"
            @click="emit('navigate', 'contact')"
          >
            Get a quote
          </button>
          <a v-if="phone" class="btn ghost" :href="`tel:${phone}`">Call us</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.services {
  --navy: #0f1d38;
  --accent: #dc7a33;
  --soft: #f4f6fa;
  background: #fff;
  color: #4b5568;
  line-height: 1.7;
}
.wrap {
  max-width: 1240px;
  margin: 0 auto;
  padding-inline: 32px;
}
h1,
h2,
h3 {
  color: var(--navy);
  font-weight: 800;
  line-height: 1.15;
}
h2 {
  margin-block: 16px;
  font-size: clamp(32px, 4.5vw, 52px);
}
em {
  color: var(--accent);
  font-style: normal;
}
button {
  font: inherit;
  cursor: pointer;
}
button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.tabs {
  position: sticky;
  top: 73px;
  z-index: 20;
  background: var(--soft);
  border-bottom: 1px solid #dde1ea;
}
.tabs .wrap {
  display: flex;
  gap: 32px;
  overflow-x: auto;
}
.tabs button {
  padding: 18px 0;
  border: 0;
  background: none;
  color: var(--navy);
  font-weight: 700;
  white-space: nowrap;
}
.tabs button:hover {
  color: var(--accent);
}

.row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;
  padding-block: 72px;
  scroll-margin-top: 132px;
}
.row + .row {
  border-top: 1px solid #e4e7ee;
}
.row.flip .media {
  order: 2;
}
.media {
  display: grid;
  place-items: center;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 20px;
  background: var(--soft);
  border: 2px dashed #c3c9d6;
}
.media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.badge {
  display: inline-block;
  padding: 6px 18px;
  border: 1px solid #f3d0b4;
  border-radius: 999px;
  background: #fdf1e9;
  color: var(--accent);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}
.text {
  margin-bottom: 16px;
}
ul {
  margin-block: 24px;
  padding: 0;
  list-style: none;
}
li {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}
li::before {
  content: "✓";
  color: var(--accent);
  font-weight: 800;
}

.btn {
  display: inline-block;
  padding: 14px 28px;
  border: 2px solid var(--accent);
  border-radius: 8px;
  background: var(--accent);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
}
.ghost {
  border-color: #8a93a8;
  background: none;
}

.advantage {
  padding-block: 80px;
  background: var(--soft);
  text-align: center;
}
.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: 32px;
  margin-top: 48px;
  text-align: left;
}
article {
  padding: 40px 32px;
  border: 1px solid #dde1ea;
  border-radius: 16px;
  background: #fff;
}
article svg {
  box-sizing: content-box;
  width: 28px;
  height: 28px;
  padding: 16px;
  margin-bottom: 20px;
  border-radius: 12px;
  background: #fdf1e9;
  fill: none;
  stroke: var(--accent);
  stroke-width: 2;
}

.cta {
  padding-block: 72px;
  background: linear-gradient(120deg, #0f1d38, #223457);
  color: #c4cad6;
}
.cta .wrap {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}
.cta h2 {
  max-width: 620px;
  margin-top: 0;
  color: #fff;
  font-size: clamp(28px, 4vw, 44px);
}
.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
}

@media (max-width: 800px) {
  .row {
    grid-template-columns: 1fr;
    gap: 24px;
    padding-block: 48px;
  }
  .row.flip .media {
    order: 0;
  }
}
</style>

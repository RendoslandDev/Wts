<script setup lang="ts">
import { computed, ref } from "vue";
import PageBanner from "../components/PageBanner.vue";

const email = ""; // applications go here; shows the "Apply" buttons

interface Job {
  title: string;
  team: "Drivers" | "Workshop" | "Office";
  type: string;
  summary: string;
  needs: string[];
}

// Add real openings here, for example:
// { title: "Driver", team: "Drivers", type: "Full time", summary: "...", needs: ["..."] }
const jobs: Job[] = [];

const teams = ["All", "Drivers", "Workshop", "Office"] as const;
const team = ref<(typeof teams)[number]>("All");
const shown = computed(() =>
  jobs.filter((j) => team.value === "All" || j.team === team.value),
);

const reasons = [
  {
    title: "Training",
    text: "Add the training you give new and current staff.",
  },
  {
    title: "Safety",
    text: "Add how you look after people on the road and in the workshop.",
  },
  { title: "Growth", text: "Add how people move up in your company." },
];
const steps = ["Apply", "Interview", "Checks", "Start work"];

const apply = (title: string) =>
  `mailto:${email}?subject=${encodeURIComponent(`Application: ${title}`)}`;
</script>

<template>
  <div class="careers">
    <PageBanner
      title="Careers"
      text="Drive, repair and plan with our team in Tarkwa."
    />

    <section class="wrap grid">
      <article
        v-for="(r, i) in reasons"
        :key="r.title"
        class="reason"
        :style="{ '--i': i }"
      >
        <h2>{{ r.title }}</h2>
        <p>{{ r.text }}</p>
      </article>
    </section>

    <section class="wrap">
      <h2>Open roles</h2>
      <div class="filters" role="group" aria-label="Filter roles">
        <button
          v-for="t in teams"
          :key="t"
          type="button"
          :aria-pressed="team === t"
          @click="team = t"
        >
          {{ t }}
        </button>
      </div>

      <details v-for="job in shown" :key="job.title">
        <summary>
          <strong>{{ job.title }}</strong>
          <span>{{ job.team }}, {{ job.type }}</span>
        </summary>
        <p>{{ job.summary }}</p>
        <ul>
          <li v-for="need in job.needs" :key="need">{{ need }}</li>
        </ul>
        <a v-if="email" class="btn" :href="apply(job.title)">Apply</a>
      </details>

      <div v-if="!shown.length" class="none">
        <p>No roles are listed here right now.</p>
        <a v-if="email" class="btn" :href="apply('General')"
          >Send your CV anyway</a
        >
      </div>
    </section>

    <section class="hiring">
      <div class="wrap">
        <h2>How hiring works</h2>
        <ol>
          <li v-for="(s, i) in steps" :key="s" :style="{ '--i': i }">
            {{ i + 1 }}. {{ s }}
          </li>
        </ol>
      </div>
      <div class="road" aria-hidden="true"><b></b></div>
    </section>
  </div>
</template>

<style scoped>
.careers {
  background: #ecebe7;
  color: #3f4245;
  line-height: 1.7;
}
.wrap {
  max-width: 1240px;
  margin: 0 auto;
  padding: 56px 32px;
}
h2 {
  margin-bottom: 12px;
  color: #26282a;
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 300;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr));
  gap: 32px;
}

/* painted bar brushes across each card */
.reason::before {
  content: "";
  display: block;
  width: 100%;
  height: 10px;
  margin-bottom: 20px;
  background: #2f5d86;
  border-radius: 3px 12px 4px 14px;
  animation: brush 0.9s calc(var(--i) * 0.2s) both;
}
.reason:nth-child(2)::before {
  background: #5f7d70;
}
.reason:nth-child(3)::before {
  background: #dc7a33;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 24px;
}
button {
  padding: 8px 20px;
  border: 1px solid #26282a;
  border-radius: 999px;
  background: none;
  color: #26282a;
  font: inherit;
  cursor: pointer;
}
button[aria-pressed="true"] {
  background: #26282a;
  color: #ecebe7;
}
button:focus-visible,
summary:focus-visible,
a:focus-visible {
  outline: 2px solid #b85f1f;
  outline-offset: 3px;
}

details,
.none {
  margin-bottom: 12px;
  padding: 20px 24px;
  background: #fff;
  border: 1px solid #d3d2cc;
  border-radius: 4px;
}
summary {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
  color: #26282a;
}
details p {
  margin-top: 16px;
}
.btn {
  display: inline-block;
  margin-top: 16px;
  padding: 10px 24px;
  border-radius: 999px;
  background: #26282a;
  color: #fff;
  text-decoration: none;
}

.hiring ol {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
  padding: 0;
  list-style: none;
}
.hiring li {
  color: #26282a;
  font-size: 20px;
  animation: rise 0.7s calc(var(--i) * 0.25s) both;
}
.road {
  position: relative;
  height: 64px;
  background: #35373a;
  overflow: hidden;
}
.road::before {
  content: "";
  position: absolute;
  inset: 30px 0 auto;
  height: 4px;
  background: repeating-linear-gradient(
    90deg,
    #ecebe7 0 34px,
    transparent 34px 60px
  );
}
b {
  position: absolute;
  top: 16px;
  left: 0;
  width: 64px;
  height: 28px;
  background: #dc7a33;
  border-radius: 6px 16px 6px 6px;
  animation: travel 9s linear infinite;
}

@keyframes brush {
  from {
    clip-path: inset(0 100% 0 0);
  }
  to {
    clip-path: inset(0);
  }
}
@keyframes rise {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
}
@keyframes travel {
  from {
    left: -64px;
  }
  to {
    left: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .reason::before,
  .hiring li,
  b {
    animation: none;
  }
  b {
    left: 10%;
  }
}
</style>

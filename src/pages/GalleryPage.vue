<script setup lang="ts">
import { computed, ref } from "vue";
import PageBanner from "../components/PageBanner.vue";

const categories = ["All", "Fleet", "Workshop", "Journeys", "Team"] as const;
type Category = (typeof categories)[number];

interface Photo {
  label: string;
  category: Exclude<Category, "All">;
  src?: string; // e.g. "/gallery/bus.jpg" (file in public/gallery/)
}

const photos: Photo[] = [
  { label: "Our buses", category: "Fleet" },
  { label: "Rental vehicles", category: "Fleet" },
  { label: "Routine service", category: "Workshop" },
  { label: "Mechanics at work", category: "Workshop" },
  { label: "On the road", category: "Journeys" },
  { label: "Staff pick-up", category: "Journeys" },
  { label: "Our drivers", category: "Team" },
  { label: "Safety briefing", category: "Team" },
];

const filter = ref<Category>("All");
const shown = computed(() =>
  photos.filter((p) => filter.value === "All" || p.category === filter.value),
);

const dialog = ref<HTMLDialogElement | null>(null);
const index = ref(0);
const current = computed(() => shown.value[index.value]);

const open = (i: number) => {
  index.value = i;
  dialog.value?.showModal();
};
const step = (by: number) => {
  index.value = (index.value + by + shown.value.length) % shown.value.length;
};
</script>

<template>
  <div class="gallery">
    <PageBanner
      title="Gallery"
      text="Our vehicles, our workshop and the journeys we make."
    />

    <div class="wrap">
      <div class="filters" role="group" aria-label="Filter photos">
        <button
          v-for="c in categories"
          :key="c"
          type="button"
          :aria-pressed="filter === c"
          @click="filter = c"
        >
          {{ c }}
        </button>
      </div>

      <TransitionGroup tag="div" name="tile" class="grid" appear>
        <button
          v-for="(photo, i) in shown"
          :key="photo.label"
          class="tile"
          type="button"
          :style="{ '--i': i }"
          @click="open(i)"
        >
          <img v-if="photo.src" :src="photo.src" alt="" loading="lazy" />
          <span>{{ photo.label }}</span>
        </button>
      </TransitionGroup>
    </div>

    <dialog
      ref="dialog"
      :aria-label="current?.label"
      @keydown.left="step(-1)"
      @keydown.right="step(1)"
      @click.self="dialog?.close()"
    >
      <template v-if="current">
        <img v-if="current.src" :src="current.src" :alt="current.label" />
        <div v-else class="empty">Photo coming soon</div>
        <p>{{ current.label }} ({{ index + 1 }} of {{ shown.length }})</p>
        <div class="controls">
          <button type="button" @click="step(-1)">Previous</button>
          <button type="button" @click="step(1)">Next</button>
          <button type="button" @click="dialog?.close()">Close</button>
        </div>
      </template>
    </dialog>
  </div>
</template>

<style scoped>
.gallery {
  background: #ecebe7;
  color: #26282a;
}
.wrap {
  max-width: 1240px;
  margin: 0 auto;
  padding: 48px 32px 72px;
}
button {
  font: inherit;
  color: inherit;
  cursor: pointer;
}
button:focus-visible {
  outline: 2px solid #b85f1f;
  outline-offset: 3px;
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 32px;
}
.filters button,
.controls button {
  padding: 8px 20px;
  border: 1px solid #26282a;
  border-radius: 999px;
  background: none;
}
.filters button[aria-pressed="true"] {
  background: #26282a;
  color: #ecebe7;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(280px, 100%), 1fr));
  gap: 16px;
}
/* painted placeholders until photos are added */
.tile {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  padding: 0;
  border: 0;
  border-radius: 4px;
  background: linear-gradient(
    155deg,
    #c9c8c1 45%,
    #9aab8a 45% 68%,
    #5f7d70 68%
  );
}
.tile:nth-child(3n + 2) {
  background: linear-gradient(
    200deg,
    #d9d5c9 50%,
    #dc7a33 50% 66%,
    #4a4d50 66%
  );
}
.tile:nth-child(3n) {
  background: linear-gradient(
    165deg,
    #dbe2e4 40%,
    #7f9bb0 40% 70%,
    #2f5d86 70%
  );
}
.tile img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}
.tile:hover img,
.tile:focus-visible img {
  transform: scale(1.06);
}
.tile span {
  position: absolute;
  left: 0;
  bottom: 0;
  padding: 8px 20px 8px 16px;
  background: #ecebe7;
  border-radius: 0 16px 0 0;
}

.tile-enter-active {
  transition:
    opacity 0.5s,
    clip-path 0.7s;
  transition-delay: calc(var(--i) * 70ms);
}
.tile-enter-from {
  opacity: 0;
  clip-path: inset(0 100% 0 0);
}
.tile-enter-to {
  clip-path: inset(0);
}

dialog {
  width: min(900px, 92vw);
  margin: auto;
  padding: 16px;
  border: 0;
  border-radius: 6px;
  background: #ecebe7;
  color: #26282a;
  text-align: center;
}
dialog::backdrop {
  background: rgba(20, 21, 22, 0.88);
}
dialog img {
  max-width: 100%;
  max-height: 65vh;
}
.empty {
  display: grid;
  place-items: center;
  height: 45vh;
  background: #d8d7d1;
}
.controls {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 8px;
}

@media (prefers-reduced-motion: reduce) {
  .tile img,
  .tile-enter-active {
    transition: none;
  }
  .tile-enter-from {
    opacity: 1;
    clip-path: none;
  }
}
</style>

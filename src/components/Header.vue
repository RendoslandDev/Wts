<script setup lang="ts">
import { ref } from "vue";
import type { Profile } from "../data/services";

defineProps<{ profile: Profile }>();
const emit = defineEmits<{ navigate: [id: string] }>();

const links = [
  { id: "intro", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "gallery", label: "Gallery" },
  { id: "careers", label: "Careers" },
] as const;

const menuOpen = ref(false);
const active = ref("intro");
const toggle = ref<HTMLButtonElement | null>(null);

const closeMenu = () => {
  if (!menuOpen.value) return;
  menuOpen.value = false;
  toggle.value?.focus();
};

const navigate = (id: string) => {
  active.value = id;
  menuOpen.value = false;
  emit("navigate", id);
};
</script>

<template>
  <header class="topbar" @keydown.esc="closeMenu">
    <div class="inner">
      <button
        class="brand"
        type="button"
        aria-label="Western Transport Service home"
        @click="navigate('intro')"
      >
        <svg class="mark" viewBox="0 -20 907 770" aria-hidden="true">
          <path
            transform="translate(0 730) scale(1 -1)"
            d="M0 730 122 0H150L145 219H134L124 419L84 730ZM145 219 122 0H150L214 730H185ZM197 730 181 489H200L262 0H290L294 219H283L264 419L234 730ZM294 219 262 0H290L418 730H328Z"
          />
          <path
            transform="translate(418 730) scale(1 -1)"
            d="M83 730V0H158V730ZM0 665H241V730H0Z"
          />
          <path
            transform="translate(664 730) scale(1 -1)"
            d="M110 -10C51 -10 23 21 23 83C23 147 25 220 34 275H106C61 189 42 127 42 95C42 66 61 58 110 58C143 58 151 78 151 104C151 236 18 470 18 614C18 703 71 740 134 740C186 740 211 709 211 647C211 609 211 533 200 465H134C179 574 192 610 192 637C192 664 176 672 134 672C101 672 93 652 93 626C93 513 226 229 226 113C226 27 173 -10 110 -10Z"
          />
        </svg>
        <span class="name">Western Transport<br />Service</span>
      </button>

      <button
        ref="toggle"
        class="toggle"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="primary-navigation"
        @click="menuOpen = !menuOpen"
      >
        {{ menuOpen ? "Close" : "Menu" }}
      </button>

      <nav
        id="primary-navigation"
        :class="{ open: menuOpen }"
        aria-label="Primary navigation"
      >
        <button
          v-for="link in links"
          :key="link.id"
          class="link"
          type="button"
          :aria-current="active === link.id ? 'true' : undefined"
          @click="navigate(link.id)"
        >
          {{ link.label }}
        </button>
        <button class="contact" type="button" @click="navigate('contact')">
          Contact us
        </button>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.topbar {
  --cement: #ecebe7;
  --ink: #26282a;
  --stone: #5c5f61;
  --line: #d3d2cc;
  position: sticky;
  top: 0;
  z-index: 40;
  background: var(--cement);
  border-bottom: 1px solid var(--line);
  color: var(--ink);
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
}

.inner {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  gap: 16px;
  min-height: 72px;
  padding: 0 32px;
}

button {
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

button:focus-visible {
  outline: 2px solid var(--ink);
  outline-offset: 3px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0;
  text-align: left;
}

.mark {
  height: 36px;
  width: auto;
  fill: currentColor;
}

.name {
  padding-left: 12px;
  border-left: 1px solid var(--stone);
  font-size: 13px;
  font-weight: 300;
  line-height: 1.35;
}

nav {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  gap: 10px;
}

.link {
  padding: 12px;
  color: var(--stone);
  font-size: 14px;
}

.link:hover,
.link[aria-current] {
  color: var(--ink);
}

.link[aria-current] {
  text-decoration: underline;
  text-underline-offset: 8px;
}

.contact,
.toggle {
  border: 1px solid var(--ink);
  border-radius: 4px;
  font-size: 14px;
}

.contact {
  margin-left: 16px;
  padding: 9px 18px;
}

.contact:hover {
  background: var(--ink);
  color: var(--cement);
}

.toggle {
  display: none;
  padding: 8px 14px;
}

@media (max-width: 1080px) {
  .inner {
    padding: 0 16px;
  }

  .toggle {
    display: block;
  }

  nav {
    display: none;
    position: absolute;
    top: calc(100% + 1px);
    right: 0;
    left: 0;
    max-height: calc(100vh - 73px);
    max-height: calc(100dvh - 73px);
    overflow-y: auto;
    padding: 8px 16px 20px;
    background: var(--cement);
    border-bottom: 1px solid var(--line);
  }

  nav.open {
    display: grid;
  }

  .link {
    text-align: left;
  }

  .contact {
    margin: 12px 0 0;
  }
}
</style>

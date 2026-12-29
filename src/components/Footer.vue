<script setup lang="ts">
import type { Profile } from "../data/services";

defineProps<{ profile: Profile }>();
const emit = defineEmits<{ navigate: [id: string] }>();

const year = new Date().getFullYear();
const linkedin = ""; // paste your LinkedIn URL to show the button

const links = [
  { id: "intro", label: "Home" },
  { id: "services", label: "Services" },
  { id: "about", label: "About Us" },
  { id: "gallery", label: "Gallery" },
  { id: "careers", label: "Careers" },
];
const offerings = ["Staff busing", "Vehicle rental", "Short transfers"];

type ContactKind = "Address" | "Phone" | "Email" | "Hours";

// 24x24 outline icons
const icons: Record<ContactKind, string> = {
  Address: "M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  Phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2Z",
  Email: "M3 6h18v12H3ZM3 7l9 7 9-7",
  Hours: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2",
};

const contacts: { label: ContactKind; value: string; href?: string }[] = [
  { label: "Address", value: "Tarkwa, Ghana" },
  { label: "Phone", value: "??" }, // add href: "tel:+233..."
  { label: "Email", value: "??" }, // add href: "mailto:..."
  { label: "Hours", value: "24/7" },
];

const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
</script>

<template>
  <footer class="footer">
    <div class="wrap columns">
      <section>
        <div class="brand">
          <svg viewBox="0 -20 907 770" aria-hidden="true">
            <path transform="translate(0 730) scale(1 -1)" d="M0 730 122 0H150L145 219H134L124 419L84 730ZM145 219 122 0H150L214 730H185ZM197 730 181 489H200L262 0H290L294 219H283L264 419L234 730ZM294 219 262 0H290L418 730H328Z" />
            <path transform="translate(418 730) scale(1 -1)" d="M83 730V0H158V730ZM0 665H241V730H0Z" />
            <path transform="translate(664 730) scale(1 -1)" d="M110 -10C51 -10 23 21 23 83C23 147 25 220 34 275H106C61 189 42 127 42 95C42 66 61 58 110 58C143 58 151 78 151 104C151 236 18 470 18 614C18 703 71 740 134 740C186 740 211 709 211 647C211 609 211 533 200 465H134C179 574 192 610 192 637C192 664 176 672 134 672C101 672 93 652 93 626C93 513 226 229 226 113C226 27 173 -10 110 -10Z" />
          </svg>
          <span>Western Transport<br />Service</span>
        </div>
        <p>
          {{ profile.name }} provides staff busing, vehicle rental and short
          transfers from Tarkwa, Ghana.
        </p>
        <a v-if="linkedin" class="social" :href="linkedin" aria-label="LinkedIn">in</a>
      </section>

      <nav aria-label="Footer">
        <h2>Quick links</h2>
        <ul class="arrows">
          <li v-for="link in links" :key="link.id">
            <button type="button" @click="emit('navigate', link.id)">{{ link.label }}</button>
          </li>
        </ul>
      </nav>

      <section>
        <h2>Our services</h2>
        <ul class="arrows">
          <li v-for="item in offerings" :key="item">{{ item }}</li>
        </ul>
      </section>

      <section>
        <h2>Contact info</h2>
        <ul>
          <li v-for="contact in contacts" :key="contact.label" class="contact">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path :d="icons[contact.label]" />
            </svg>
            <span class="sr-only">{{ contact.label }}:</span>
            <a v-if="contact.href" :href="contact.href">{{ contact.value }}</a>
            <span v-else>{{ contact.value }}</span>
          </li>
        </ul>
      </section>
    </div>

    <div class="wrap">
      <p class="legal">© {{ year }} {{ profile.name }}. All rights reserved.</p>
    </div>

    <button class="top" type="button" aria-label="Back to top" @click="toTop">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 15 6-6 6 6" /></svg>
    </button>
  </footer>
</template>

<style scoped>
.footer {
  --accent: #dc7a33;
  background: #0b1528;
  /* background:white; */
  color: #a3a9b5;
  font-size: 15px;
  line-height: 1.7;
}

.wrap {
  max-width: 1240px;
  margin: 0 auto;
  padding-inline: 32px;
}

.columns {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  gap: 40px;
  padding-block: 56px;
}

.brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  color: #fff;
  line-height: 1.3;
}

.brand svg {
  height: 36px;
  width: auto;
  fill: currentColor;
}

.brand span {
  padding-left: 12px;
  border-left: 1px solid currentColor;
}

h2 {
  margin-bottom: 24px;
  color: #fff;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

h2::after {
  content: "";
  display: block;
  width: 40px;
  height: 3px;
  margin-top: 12px;
  background: var(--accent);
}

ul {
  padding: 0;
  list-style: none;
}

li {
  margin-bottom: 12px;
}

.arrows li {
  display: flex;
  gap: 10px;
}

.arrows li::before {
  content: "→";
  color: var(--accent);
}

button {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
}

button:hover,
a:hover {
  color: #fff;
}

a {
  color: inherit;
}

button:focus-visible,
a:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 3px;
}

.contact {
  display: flex;
  gap: 12px;
  overflow-wrap: anywhere;
}

.contact svg,
.top svg {
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.contact svg {
  margin-top: 3px;
  color: var(--accent);
}

.social {
  display: inline-grid;
  place-items: center;
  width: 44px;
  height: 44px;
  margin-top: 24px;
  border-radius: 10px;
  background: #1b2538;
  font-weight: 700;
}

.legal {
  padding-block: 28px;
  border-top: 1px solid #222d42;
  font-size: 14px;
}

.top {
  position: fixed;
  right: 24px;
  bottom: 24px;
  z-index: 30;
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: var(--accent);
  color: #000;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

@media (max-width: 900px) {
  .columns {
    grid-template-columns: 1fr 1fr;
  }

  .legal {
    padding-bottom: 96px;
  }
}

@media (max-width: 560px) {
  .columns {
    grid-template-columns: 1fr;
  }
}
</style>
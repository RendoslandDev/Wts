<script setup lang="ts">
import { reactive } from "vue";
import Hero from "../components/Heropage.vue";
import { startingDate, presentDate } from "../data/services";

const emit = defineEmits<{ navigate: [id: string] }>();

// whole years since startingDate
const beforeAnniversary =
  presentDate <
  new Date(
    presentDate.getFullYear(),
    startingDate.getMonth(),
    startingDate.getDate(),
  );
const years =
  presentDate.getFullYear() -
  startingDate.getFullYear() -
  (beforeAnniversary ? 1 : 0);

// Replace the placeholders below with your own details
const email = ""; // the form needs this to send
const phone = ""; // shows the "Call us" button
const stats = [
  { value: `${years}+`, label: "Years of experience" },
  { value: "00", label: "Team members" },
  { value: "00", label: "Vehicles" },
  { value: "00", label: "Locations" },
];
const offers: { title: string; text: string; image?: string }[] = [
  {
    title: "Staff busing",
    text: "Describe this service in one or two sentences.",
  },
  {
    title: "Vehicle rental",
    text: "Describe this service in one or two sentences.",
  },
  {
    title: "Short transfers",
    text: "Describe this service in one or two sentences.",
  },
];
const aboutPoints = ["Add a key fact", "Add a second fact", "Add a third fact"];
const aboutImage = ""; // e.g. "/about.jpg" (file in public/)
const reasons = [
  "Safety",
  "Reliability",
  "Trained drivers",
  "Well-kept fleet",
  "Clear communication",
  "Customer focus",
];
const certificates = ["Certification 1", "Certification 2", "Certification 3"];
const hours = [
  { day: "Monday – Friday", time: "Add hours" },
  { day: "Saturday", time: "Add hours" },
  { day: "Sunday", time: "Add hours" },
];

const form = reactive({ name: "", from: "", subject: "", message: "" });
const send = () => {
  const body = `${form.message}\n\n${form.name}\n${form.from}`;
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
};
const toForm = () =>
  document.getElementById("home-form")?.scrollIntoView({ behavior: "smooth" });
</script>

<template>
  <div class="home">
    <Hero @navigate="emit('navigate', $event)" />

    <section class="stats">
      <div class="wrap grid">
        <p v-for="s in stats" :key="s.label">
          <strong>{{ s.value }}</strong
          >{{ s.label }}
        </p>
      </div>
    </section>

    <section class="block">
      <div class="wrap center">
        <h2>Transport <em>Solutions</em></h2>
        <div class="grid">
          <article v-for="o in offers" :key="o.title" class="card offer">
            <img v-if="o.image" :src="o.image" :alt="o.title" />
            <div v-else class="photo">Photo</div>
            <h3>{{ o.title }}</h3>
            <p>{{ o.text }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="block soft">
      <div class="wrap split">
        <div class="about-media">
          <img v-if="aboutImage" :src="aboutImage" alt="Our company" />
          <div v-else class="photo">Photo</div>
          <p class="founded">
            <strong>{{ startingDate.getFullYear() }}</strong
            >Founded
          </p>
        </div>
        <div>
          <h2>Your Trusted <em>Transport Partner</em></h2>
          <p>
            Add a short paragraph about your company, where it works and what it
            does.
          </p>
          <ul>
            <li v-for="point in aboutPoints" :key="point">✓ {{ point }}</li>
          </ul>
          <button class="btn" type="button" @click="emit('navigate', 'about')">
            → Our full story
          </button>
        </div>
      </div>
    </section>

    <section class="block">
      <div class="wrap center">
        <h2>What Sets <em>Us Apart</em></h2>
        <div class="grid">
          <article v-for="r in reasons" :key="r" class="card">
            <h3>{{ r }}</h3>
            <p>Add a sentence that explains this.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="block soft">
      <div class="wrap center">
        <h2>Our <em>Standards</em></h2>
        <div class="grid">
          <article v-for="c in certificates" :key="c" class="card">
            <h3>{{ c }}</h3>
            <p>Add the certificate name and issuer.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="cta">
      <div class="wrap split">
        <div>
          <h2>Ready to Plan Your Next Trip?</h2>
          <p>Tell us what you need and we will help.</p>
        </div>
        <div class="actions">
          <button class="btn" type="button" @click="toForm">Get a quote</button>
          <a v-if="phone" class="btn ghost" :href="`tel:${phone}`">Call us</a>
        </div>
      </div>
    </section>

    <section id="home-form" class="block">
      <div class="wrap center">
        <h2>Get In <em>Touch</em></h2>
      </div>
      <div class="wrap split top">
        <div>
          <p><strong>Address</strong><br />Tarkwa, Ghana</p>
          <p>
            <strong>Phone</strong><br />{{ phone || "Add your phone number" }}
          </p>
          <p>
            <strong>Email</strong><br />{{ email || "Add your email address" }}
          </p>
          <dl class="card">
            <template v-for="h in hours" :key="h.day">
              <dt>{{ h.day }}</dt>
              <dd>{{ h.time }}</dd>
            </template>
          </dl>
        </div>
        <form class="card" @submit.prevent="send">
          <label
            >Full name<input v-model="form.name" autocomplete="name" required
          /></label>
          <label
            >Email address<input
              v-model="form.from"
              type="email"
              autocomplete="email"
              required
          /></label>
          <label>Subject<input v-model="form.subject" required /></label>
          <label
            >Message<textarea
              v-model="form.message"
              rows="5"
              required
            ></textarea>
          </label>
          <button class="btn" type="submit" :disabled="!email">
            Send message
          </button>
          <small v-if="!email">Set the company email to turn on sending.</small>
        </form>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home {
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
h2,
h3,
strong {
  color: var(--navy);
  font-weight: 800;
  line-height: 1.2;
}
h2 {
  margin-block: 16px 32px;
  font-size: clamp(30px, 4.5vw, 48px);
}
em {
  color: var(--accent);
  font-style: normal;
}
.block {
  padding-block: 72px;
}
.soft {
  background: var(--soft);
}
.center {
  text-align: center;
}
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
  gap: 24px;
}
.split {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(360px, 100%), 1fr));
  gap: 48px;
  align-items: center;
}
.top {
  align-items: start;
}

.stats {
  background: var(--navy);
  color: #a3acbf;
  padding-block: 40px;
  text-align: center;
}
.stats strong {
  display: block;
  color: var(--accent);
  font-size: 48px;
}

.card {
  padding: 28px;
  border: 1px solid #dde1ea;
  border-radius: 16px;
  background: #fff;
  text-align: left;
}
.offer {
  padding-top: 0;
  overflow: hidden;
}
.offer img,
.offer .photo {
  width: calc(100% + 56px);
  margin: 0 -28px 20px;
}
img,
.photo {
  display: grid;
  place-items: center;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  background: #e4e8f0;
}

.about-media {
  position: relative;
}
.about-media img,
.about-media .photo {
  border-radius: 20px;
}
.founded {
  position: absolute;
  top: 24px;
  right: 12px;
  padding: 16px 24px;
  border-radius: 12px;
  background: var(--accent);
  color: #fff;
  text-align: center;
}
.founded strong {
  display: block;
  color: #fff;
  font-size: 34px;
}
ul {
  margin-block: 24px;
  padding: 0;
  list-style: none;
}

.cta {
  padding-block: 64px;
  background: var(--navy);
  color: #c4cad6;
}
.cta h2 {
  margin-block: 0 12px;
  color: #fff;
}
.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 16px;
}

.btn {
  display: inline-block;
  padding: 14px 28px;
  border: 2px solid var(--accent);
  border-radius: 8px;
  background: var(--accent);
  color: #fff;
  font: inherit;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
}
.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.ghost {
  border-color: #8a93a8;
  background: none;
}

dl {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 12px;
}
dd {
  margin: 0;
}
form {
  display: grid;
  gap: 16px;
}
label {
  display: grid;
  gap: 6px;
  color: var(--navy);
  font-weight: 700;
}
input,
textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #dde1ea;
  border-radius: 8px;
  font: inherit;
}
input:focus-visible,
textarea:focus-visible,
.btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
</style>

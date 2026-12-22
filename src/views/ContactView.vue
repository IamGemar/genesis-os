<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import SectionHeader from '../components/common/SectionHeader.vue'
import { profile } from '../data/profile'
import { services } from '../data/services'

const route = useRoute()

const form = reactive({
  name: '',
  email: '',
  subject: '',
  type: 'General inquiry',
  message: '',
})

const errors = reactive({})
const sent = ref(false)

const configured = computed(() => Boolean(import.meta.env.VITE_CONTACT_ENDPOINT))

watch(
  () => route.query.service,
  (value) => {
    const selected = services.find((s) => s.id === value)

    if (selected) {
      form.type = 'Service inquiry'
      form.subject = `Inquiry: ${selected.title}`
    }
  },
  { immediate: true },
)

function validate() {
  Object.keys(errors).forEach((k) => delete errors[k])

  if (!form.name.trim()) {
    errors.name = 'Please enter your name.'
  } else if (form.name.trim().length > 100) {
    errors.name = 'Name must be 100 characters or fewer.'
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!form.subject.trim()) {
    errors.subject = 'Please add a subject.'
  } else if (form.subject.length > 120) {
    errors.subject = 'Subject must be 120 characters or fewer.'
  }

  if (!form.message.trim()) {
    errors.message = 'Please write a message.'
  } else if (form.message.trim().length < 10) {
    errors.message = 'Message must contain at least 10 characters.'
  } else if (form.message.length > 3000) {
    errors.message = 'Message must be 3,000 characters or fewer.'
  }

  return Object.keys(errors).length === 0
}

async function submit() {
  sent.value = false

  if (!validate()) return

  if (!configured.value) {
    if (!profile.email) {
      errors.submit =
        'Email delivery is not configured. Add your email in src/data/profile.js or configure VITE_CONTACT_ENDPOINT.'
      return
    }

    const body = `Name: ${form.name}\nEmail: ${form.email}\nInquiry: ${form.type}\n\n${form.message}`

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
    return
  }

  try {
    const response = await fetch(import.meta.env.VITE_CONTACT_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form }),
    })

    if (!response.ok) throw new Error('Request failed')

    sent.value = true

    Object.assign(form, {
      name: '',
      email: '',
      subject: '',
      type: 'General inquiry',
      message: '',
    })
  } catch {
    errors.submit = 'The message could not be sent. Please try again or email directly.'
  }
}
</script>

<template>
  <div class="page-content">
    <SectionHeader
      eyebrow="COMMUNICATION CENTER / 06"
      title="Let's make something useful."
      description="Have a project in mind, a question, or an opportunity? Send a message and tell me a little about it."
    />

    <div class="contact-layout">
      <aside class="contact-aside">
        <div class="contact-card panel">
          <div class="eyebrow mono">DIRECT CHANNELS</div>
          <h2>Reach out directly.</h2>
          <p>Choose a channel that works best for you.</p>

          <a
            v-if="profile.email"
            :href="`mailto:${profile.email}`"
            class="contact-channel"
          >
            <span class="channel-icon">
              <i class="bi bi-envelope"></i>
            </span>
            <span>
              <small>EMAIL</small>
              <strong>{{ profile.email }}</strong>
            </span>
            <i class="bi bi-arrow-up-right"></i>
          </a>

          <a
            v-if="profile.github"
            :href="profile.github"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-channel"
          >
            <span class="channel-icon">
              <i class="bi bi-github"></i>
            </span>
            <span>
              <small>GITHUB</small>
              <strong>View profile</strong>
            </span>
            <i class="bi bi-arrow-up-right"></i>
          </a>

          <a
            v-if="profile.linkedin"
            :href="profile.linkedin"
            target="_blank"
            rel="noopener noreferrer"
            class="contact-channel"
          >
            <span class="channel-icon">
              <i class="bi bi-linkedin"></i>
            </span>
            <span>
              <small>LINKEDIN</small>
              <strong>Connect professionally</strong>
            </span>
            <i class="bi bi-arrow-up-right"></i>
          </a>
        </div>

        <div class="availability-card">
          <span class="live-dot"></span>
          <div>
            <strong>{{ profile.availability }}</strong>
            <!--<p>Availability is managed in <code>src/data/profile.js</code>.</p>-->
          </div>
        </div>
      </aside>

      <section class="contact-form-panel panel">
        <div class="form-heading">
          <div>
            <div class="eyebrow mono">SEND A MESSAGE</div>
            <h2>Tell me about it.</h2>
          </div>
          <span class="mono form-required">* REQUIRED</span>
        </div>

        <div v-if="sent" class="form-alert success" role="status">
          <i class="bi bi-check-circle"></i>
          Your message was submitted successfully.
        </div>

        <div v-if="errors.submit" class="form-alert error" role="alert">
          <i class="bi bi-exclamation-circle"></i>
          {{ errors.submit }}
        </div>

        <form @submit.prevent="submit" novalidate>
          <div class="form-two-col">
            <div class="form-field">
              <label for="contact-name">
                Full name <span>*</span>
              </label>
              <input
                id="contact-name"
                v-model="form.name"
                maxlength="100"
                autocomplete="name"
                :aria-invalid="!!errors.name"
                aria-describedby="name-error"
              >
              <small
                v-if="errors.name"
                id="name-error"
                class="field-error"
              >
                {{ errors.name }}
              </small>
            </div>

            <div class="form-field">
              <label for="contact-email">
                Email address <span>*</span>
              </label>
              <input
                id="contact-email"
                v-model="form.email"
                type="email"
                maxlength="254"
                autocomplete="email"
                :aria-invalid="!!errors.email"
                aria-describedby="email-error"
              >
              <small
                v-if="errors.email"
                id="email-error"
                class="field-error"
              >
                {{ errors.email }}
              </small>
            </div>
          </div>

          <div class="form-two-col">
            <div class="form-field">
              <label for="contact-subject">
                Subject <span>*</span>
              </label>
              <input
                id="contact-subject"
                v-model="form.subject"
                maxlength="120"
                :aria-invalid="!!errors.subject"
                aria-describedby="subject-error"
              >
              <small
                v-if="errors.subject"
                id="subject-error"
                class="field-error"
              >
                {{ errors.subject }}
              </small>
            </div>

            <div class="form-field">
              <label for="contact-type">Inquiry type</label>
              <select id="contact-type" v-model="form.type">
                <option>General inquiry</option>
                <option>Project collaboration</option>
                <option>Job opportunity</option>
                <option>Service inquiry</option>
                <option>Other</option>
              </select>
            </div>
          </div>

          <div class="form-field">
            <label for="contact-message">
              Message <span>*</span>
            </label>
            <textarea
              id="contact-message"
              v-model="form.message"
              rows="6"
              maxlength="3000"
              placeholder="A little context about what you have in mind..."
              :aria-invalid="!!errors.message"
              aria-describedby="message-help message-error"
            ></textarea>

            <div class="textarea-meta">
              <small id="message-help">
                At least 10 characters. Maximum 3,000.
              </small>
              <small>{{ form.message.length }}/3000</small>
            </div>

            <small
              v-if="errors.message"
              id="message-error"
              class="field-error"
            >
              {{ errors.message }}
            </small>
          </div>

          <button class="button-primary submit-button" type="submit">
            {{ configured ? 'Send message' : 'Continue with email' }}
            <i class="bi bi-arrow-up-right"></i>
          </button>

          <p class="form-disclaimer" v-if="!configured">
            <i class="bi bi-info-circle"></i>
            Direct form delivery is not configured. This form validates your message, then opens your email application with the details prepared. No message is stored or falsely marked as sent.
          </p>

          <p class="form-disclaimer" v-else>
            <i class="bi bi-lock"></i>
            Your message is sent to the configured endpoint. Server-side validation and spam protection must be enabled there.
          </p>
        </form>
      </section>
    </div>
  </div>
</template>
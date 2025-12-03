<script>
export default {
  data() {
    return { name: "", email: "", message: "", sent: false }
  },
  methods: {
    submitForm() {
      this.sent = true
    }
  }
}
</script>

<template>
  <div class="container">
    <h1>Contact Us</h1>

    <form @submit.prevent="submitForm">
      <input v-model="name" placeholder="Name" required />
      <input v-model="email" placeholder="Email" required />
      <textarea v-model="message" placeholder="Message"></textarea>
      <button>Send</button>
    </form>

    <p v-if="sent" style="color:green;">Message Sent!</p>
  </div>
</template>

<style>
form { display: flex; flex-direction: column; gap: 10px; width: 300px; }
input, textarea { padding: 8px; }
button { padding: 10px; background:#111; color:white; border:none; }
</style>

<script>
import axios from "axios"

export default {
  data() {
    return { category: null }
  },
  async created() {
    const slug = this.$route.params.slug
    const res = await axios.get(
      `http://localhost:1337/api/categories?filters[slug][$eq]=${slug}&populate[reviews][populate]=*`
    )
    this.category = res.data.data[0]
  }
}
</script>

<template>
  <div class="container" v-if="category">
    <h1>{{ category.attributes.name }}</h1>

    <div class="grid">
      <div v-for="review in category.attributes.reviews.data" :key="review.id" class="card">
        <img :src="review.attributes.image.data.attributes.url" />
        <h3>{{ review.attributes.title }}</h3>
        <p>⭐ {{ review.attributes.rating }}/10</p>
        <router-link :to="'/review/' + review.attributes.slug">Read Review</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios"

export default {
  data() {
    return {
      reviews: [],
      search: ""
    }
  },
  async created() {
    const res = await axios.get("http://localhost:1337/api/reviews?populate=*")
    this.reviews = res.data.data
  },
  computed: {
    filteredReviews() {
      return this.reviews.filter(r =>
        r.attributes.title.toLowerCase().includes(this.search.toLowerCase())
      )
    }
  }
}
</script>

<template>
  <div class="container">
    <h1>Anime Reviews</h1>

    <input v-model="search" placeholder="Search reviews..." style="width:100%; padding:10px; margin:20px 0;" />

    <div class="grid">
      <div v-for="review in filteredReviews" :key="review.id" class="card">
        <img :src="review.attributes.image.data?.attributes.url" />
        <h3>{{ review.attributes.title }}</h3>
        <p>⭐ {{ review.attributes.rating }}/10</p>
        <router-link :to="'/review/' + review.attributes.slug">Read Review</router-link>
      </div>
    </div>
  </div>
</template>

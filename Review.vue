<script>
import axios from "axios"

export default {
  data() {
    return { review: null }
  },
  async created() {
    const slug = this.$route.params.slug
    const res = await axios.get(
      `http://localhost:1337/api/reviews?filters[slug][$eq]=${slug}&populate=*`
    )
    this.review = res.data.data[0]
  }
}
</script>

<template>
  <div class="container" v-if="review">
    <h1>{{ review.attributes.title }}</h1>

    <img :src="review.attributes.image.data.attributes.url" style="width:100%; height:300px; object-fit:cover" />

    <p>⭐ Rating: {{ review.attributes.rating }}/10</p>

    <div v-html="review.attributes.description"></div>
  </div>
</template>

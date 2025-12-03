<script>
import axios from "axios"

export default {
  data() {
    return { categories: [] }
  },
  async created() {
    const res = await axios.get("http://localhost:1337/api/categories")
    this.categories = res.data.data
  }
}
</script>

<template>
  <div class="container">
    <h1>Categories</h1>

    <ul>
      <li v-for="c in categories" :key="c.id">
        <router-link :to="'/category/' + c.attributes.slug">
          {{ c.attributes.name }}
        </router-link>
      </li>
    </ul>
  </div>
</template>

<style>
ul { list-style: none; padding: 0; }
li { font-size: 20px; margin: 10px 0; }
</style>

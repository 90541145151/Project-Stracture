<template>
  <div>
    <nav class="nav">
      <router-link to="/">Home</router-link>
      <router-link to="/categories">Categories</router-link>
      <router-link to="/about">About</router-link>
      <router-link to="/contact">Contact</router-link>
    </nav>

    <router-view />
  </div>
</template>

<style>
.nav {
  display: flex;
  gap: 25px;
  background: #111;
  padding: 20px;
}
.nav a {
  color: white;
  text-decoration: none;
  font-weight: 600;
}
.nav a.router-link-active {
  color: #ffcc00;
}
</style>

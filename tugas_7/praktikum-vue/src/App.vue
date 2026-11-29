<script setup>
import { useCartStore } from './stores/cart'

const cart = useCartStore()
</script>

<template>
  <nav>
    <h2>MyShop</h2>

    <div class="menu">
      <RouterLink to="/">
        Beranda
      </RouterLink>

      <RouterLink to="/cart">
        Keranjang ({{ cart.totalItems }})
      </RouterLink>
    </div>
  </nav>

  <main>
    <RouterView />
  </main>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #f4f6f8;
  color: #222;
}

nav {
  background: #166534;
  color: white;
  padding: 15px 30px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.menu {
  display: flex;
  gap: 20px;
}

nav a {
  color: white;
  text-decoration: none;
}

.router-link-exact-active {
  font-weight: bold;
  text-decoration: underline;
}

main {
  max-width: 1100px;
  margin: auto;
  padding: 30px;
}
</style>
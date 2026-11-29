<script setup>
import ProductCard from '../components/Product.vue'

const products = [
  {
    id: 1,
    name: 'Laptop',
    price: 7500000,
    icon: '💻'
  },
  {
    id: 2,
    name: 'Headphone',
    price: 350000,
    icon: '🎧'
  },
  {
    id: 3,
    name: 'Mouse Wireless',
    price: 150000,
    icon: '🖱️'
  },
  {
    id: 4,
    name: 'SmartPhone',
    price: 4000000,
    icon: '📱'
  }
]
</script>

<template>
  <div>
    <h1>Katalog Produk</h1>
    <p>Silakan pilih produk yang ingin dibeli.</p>

    <div class="product-list">
      <ProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
      />
    </div>
  </div>
</template>

<style scoped>
.product-list {
  display: grid;
  grid-template-columns:
    repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}
</style>
<script setup>
import {useCartStore} from '../stores/cart'

defineProps({
    product: {
        type: Object,
        requiered: true
    }
})

const cart = useCartStore()

const formatRupiah = (price) => 'Rp' + price.toLocaleString('id-ID')
</script>

<template>
    <div class="product-card">
        <div class="product-icon">
            {{ product.icon }}
        </div>

        <h3>{{ product.name }}</h3>
        <p>{{ formatRupiah(product.price) }}</p>

        <button @click="cart.addToCart(product)">
            beli
        </button>
    </div>
</template>

<style scooped>
.product-card {
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 24px;
  text-align: center;
  background: white;
}

product-icon {
  font-size: 64px;
}

button {
  background: #16a34a;
  color: white;
  border: none;
  padding: 10px 30px;
  border-radius: 6px;
  cursor: pointer;
}

button:hover {
  background: #15803d;
}

</style>
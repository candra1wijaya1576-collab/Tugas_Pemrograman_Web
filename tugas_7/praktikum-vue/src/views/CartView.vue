<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()

const formatRupiah = (price) =>
  'Rp ' + price.toLocaleString('id-ID')
</script>

<template>
  <div>
    <h1>Keranjang Belanja</h1>

    <p v-if="cart.items.length === 0">
      Keranjang belanja masih kosong.
    </p>

    <div v-else>
      <div
        v-for="item in cart.items"
        :key="item.id"
        class="cart-item"
      >
        <h3>{{ item.icon }} {{ item.name }}</h3>

        <p>Harga: {{ formatRupiah(item.price) }}</p>

        <p>Jumlah: {{ item.quantity }}</p>

        <p>
          Subtotal:
          {{ formatRupiah(item.price * item.quantity) }}
        </p>

        <button @click="cart.removeFromCart(item.id)">
          Hapus
        </button>
      </div>

      <h3>Total Barang: {{ cart.totalItems }}</h3>

      <h2>
        Total Harga: {{ formatRupiah(cart.totalPrice) }}
      </h2>

      <button @click="cart.clearCart()">
        Kosongkan Keranjang
      </button>
    </div>
  </div>
</template>

<style scoped>
.cart-item {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 15px;
}

button {
  background: #dc2626;
  color: white;
  border: none;
  padding: 10px 15px;
  border-radius: 6px;
  cursor: pointer;
}
</style>
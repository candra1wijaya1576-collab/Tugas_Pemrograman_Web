
<script setup>
import { ref, computed } from 'vue'

// Data input buku
const judul = ref('')
const kategori = ref('')
const sudahDibaca = ref(false)

// Daftar buku
const daftarBuku = ref([])

// Menambahkan buku
function tambahBuku() {
  if (judul.value.trim() === '' || kategori.value === '') {
    alert('Judul dan kategori buku wajib diisi!')
    return
  }

  daftarBuku.value.push({
    id: Date.now(),
    judul: judul.value,
    kategori: kategori.value,
    sudahDibaca: sudahDibaca.value
  })

  // Reset input
  judul.value = ''
  kategori.value = ''
  sudahDibaca.value = false
}

// Menghitung buku yang sudah selesai dibaca
const jumlahSelesai = computed(() => {
  return daftarBuku.value.filter(
    buku => buku.sudahDibaca
  ).length
})
</script>

<template>
  <div class="container">
    <h1>📚 Buku Catatan</h1>
    <p class="subtitle">
      Catat dan pantau buku yang sedang kamu baca.
    </p>

    <!-- Form Input Buku -->
    <div class="form-container">
      <h2>Tambah Buku</h2>

      <form @submit.prevent="tambahBuku">
        <label>Judul Buku</label>
        <input
          v-model="judul"
          type="text"
          placeholder="Masukkan judul buku"
        />

        <label>Kategori Buku</label>
        <select v-model="kategori">
          <option value="">Pilih kategori</option>
          <option value="Novel">Novel</option>
          <option value="Pendidikan">Pendidikan</option>
          <option value="Teknologi">Teknologi</option>
          <option value="Sejarah">Sejarah</option>
          <option value="Motivasi">Motivasi</option>
          <option value="Lainnya">Lainnya</option>
        </select>

        <label class="checkbox-label">
          <input
            v-model="sudahDibaca"
            type="checkbox"
          />
          Sudah selesai dibaca
        </label>

        <button type="submit">Tambah Buku</button>
      </form>
    </div>

    <!-- Statistik Buku -->
    <div class="statistik">
      <h3>Statistik Membaca</h3>
      <p>Total buku: {{ daftarBuku.length }}</p>
      <p>Buku selesai dibaca: {{ jumlahSelesai }}</p>
      <p>Belum selesai:
        {{ daftarBuku.length - jumlahSelesai }}
      </p>
    </div>

    <!-- Daftar Buku -->
    <div class="daftar-container">
      <h2>Daftar Buku</h2>

      <p v-if="daftarBuku.length === 0">
        Belum ada buku yang ditambahkan.
      </p>

      <div
        v-for="buku in daftarBuku"
        :key="buku.id"
        class="buku-item"
      >
        <div>
          <h3>{{ buku.judul }}</h3>
          <p>Kategori: {{ buku.kategori }}</p>
          <span
            :class="buku.sudahDibaca ? 'selesai' : 'belum'"
          >
            {{ buku.sudahDibaca
              ? 'Selesai Dibaca'
              : 'Belum Dibaca' }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

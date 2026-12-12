import { Hono } from 'hono'

const app = new Hono()

//data inventaris
type Barang = {
  id: number
  nama: string
  kategori: string
  jumlah: number
  kondisi: string
  lokasi: string
}

type BarangBaru = Omit<Barang, 'id'>

// Data Awal LAB
let inventaris: Barang[] = [
  {
    id: 1,
    nama: 'komputer',
    kategori: 'Perangkat Komputer',
    jumlah: 10,
    kondisi: 'Layak Pakai',
    lokasi: 'Lab Komputer'
  },
  {
    id: 2,
    nama: 'Proyektor',
    kategori: 'Perangkat Presentasi',
    jumlah: 4,
    kondisi: 'Layak Pakai',
    lokasi: 'Lab Komputer'
  },
  {
    id: 3,
    nama: 'Switch',
    kategori: 'Perangkat Jaringan',
    jumlah: 4,
    kondisi: 'Sedikit Kurang Baik',
    lokasi: 'Ruang Server'
  },
  {
    id: 4,
    nama: 'Router',
    kategori: 'Perangkat Jaringan',
    jumlah: 2,
    kondisi: 'Layak Pakai',
    lokasi: 'Ruang Server'
  }
]

// Endpoint Utama
app.get('/', (c) => {
  return c.text('API Inventaris Laboratorium Berhasil Berjalan!!!Cihuyyy')
})

// Get: Tampilkan all inventaris
app.get('/api/inventaris',(c) => {
  return c.json({
    pesan: 'Data Inventaris Laboratorium',
    total: inventaris.length,
    data: inventaris
  })
})

// Get: Tampilkan detail barang berdasarkan ID
app.get('/api/inventaris/:id', (c) => {
  const id = Number(c.req.param('id'))

  if (!Number.isInteger(id) || id <= 0) {
    return c.json({
      error: 'ID harus berupa angka positif'
    }, 400)
  }

  const barang = inventaris.find((item) => item.id === id)

   if (!barang) {
    return c.json({
      error: 'Barang tidak ditemukan'
    }, 404)
  }

  return c.json({
    pesan: 'Detail barang berhasil ditemukan',
    data: barang
  }, 200)
})

// 3. POST: Menambahkan barang baru
app.post('/api/inventaris', async (c) => {
  let body: BarangBaru

  try {
    body = await c.req.json<BarangBaru>()
  } catch {
    return c.json({
      error: 'Format JSON tidak valid'
    }, 400)
  }

  if (
    typeof body.nama !== 'string' ||
    !body.nama.trim() ||
    typeof body.kategori !== 'string' ||
    !body.kategori.trim() ||
    !Number.isInteger(body.jumlah) ||
    body.jumlah <= 0 ||
    typeof body.kondisi !== 'string' ||
    !body.kondisi.trim() ||
    typeof body.lokasi !== 'string' ||
    !body.lokasi.trim()
  ) {
    return c.json({
      error: 'Data barang tidak lengkap atau tidak valid'
    }, 400)
  }

  const idBaru = inventaris.length > 0
    ? Math.max(...inventaris.map((item) => item.id)) + 1
    : 1

  const barangBaru: Barang = {
    id: idBaru,
    nama: body.nama.trim(),
    kategori: body.kategori.trim(),
    jumlah: body.jumlah,
    kondisi: body.kondisi.trim(),
    lokasi: body.lokasi.trim()
  }

  inventaris.push(barangBaru)

  return c.json({
    pesan: 'Berhasil menambahkan barang inventaris',
    data: barangBaru
  }, 201)
})

export default app

import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

// Route sederhana Hello World
app.get('/', (c) => {
  return c.text('Hello World! Server siap menerima data.')
})

app.post('/daftar', async (c) =>{
  //mengambil data body dari request (misal format JSON)
  const body = await c.req.json()

  //cek di terminal, data apa yang dikirim user?
  console.log('Data yang masuk:', body )

  return c.json({ message: 'Data diterima (tapi belum dicek)'})
})

app.post('/daftar-basic', async (c) =>{
  const body = await c.req.json()
  const nama = body.nama
  const email = body.email

  //validasi manual
  //1. cek apakah nama ada?
  if(!nama) {
    return c.json({ error: 'Nama wajib diisi' }, 400)
  }
  //2. cek apakah email ada?
  if (!email) {
    return c.json({ error: 'Email wajib diisi!' }, 400)
  }
  //jika lolos semua if diatas:
  return c.json({ message: 'Pendaftaran Berhasil', data: body })
})

// --- AREA FUNCTION (Kamus Logika) ---
// Fungsi cek nama
function isNameValid(nama) {
  //jika nama tidak ada, atau string kosong
  if (!nama || nama.trim() === '') return false;
  //jika nama kependekan (misal cuma 2 huruf)
  if (nama.lenght < 3) return false;
  return true;
}

//fungsi cek email sederhana (tanpa regex)
function isEmailvalid(email) {
  if (!email) return false;
  //harus ada karakter '@'
  if (!email.includes('@')) return false;
  return true;
}

// --AREA ROUTE (jalur utama) ---

app.post('/daftar-rapi', async (c) => {
  const body = await c.req.json()

  //panggil satpam (function) kita
  if (!isNameValid(body.nama)) {
    return c.json({ error: 'Nama tidak valid! Minimal 3 huruf.' }, 400)
  }

  if (!isEmailvalid(body.email)) {
    return c.json({ error: 'Email tidak valid! harus ada @.' }, 400)
  }

  return c.json({
    message: 'Validasi Lolos! Data disimpan.',
    data: body
  })
})

const port = 3001
console.log(`Server berjalan di port ${port}`)
serve({fetch: app.fetch,port}) 



import './App.css'

const brandName = 'Martabak Mesir 3F'
const whatsappNumber = '6281234567890'
const whatsappMessage = 'Halo, saya ingin pesan Martabak Mesir 3F.'
const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
const businessAddress = 'Jl. Contoh UMKM No. 3, Kota Anda'
const businessHours = 'Setiap hari, 16.00 - 23.00'
const mapsUrl = 'https://maps.google.com'

const menuItems = [
  {
    name: 'Martabak Mesir Biasa',
    description: 'Martabak Mesir isi ayam dengan kulit renyah, rasa gurih, dan kuah kari hangat.',
    price: 'Rp11.000',
    label: 'Menu utama',
  },
]

const strengths = [
  'Dibuat dadakan saat ada pesanan',
  'Kulit renyah dengan isian tebal',
  'Bumbu kari gurih dan hangat',
  'Cocok untuk cemilan, makan malam, dan acara kecil',
]

function App() {
  return (
    <main className="page">
      <header className="header">
        <a href="#" className="brand">
          <span className="brandMark">3F</span>
          <span>{brandName}</span>
        </a>

        <nav className="nav">
          <a href="#menu">Menu</a>
          <a href="#lokasi">Lokasi</a>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            Pesan
          </a>
        </nav>
      </header>

      <section className="hero">
        <p className="eyebrow">Fresh dari gerai 3F</p>

        <h1>
          Martabak Mesir hangat untuk sore yang lebih gurih.
          <span> Pesan cepat, makan puas.</span>
        </h1>

        <p className="heroText">
          Nikmati martabak Mesir dengan kulit renyah, isian tebal, dan bumbu kari
          yang harum. Dibuat saat dipesan agar sampai ke meja tetap fresh.
        </p>

        <div className="heroActions">
          <a className="primaryButton" href={whatsappUrl} target="_blank" rel="noreferrer">
            Order via WhatsApp
          </a>

          <a className="secondaryButton" href="#menu">
            Lihat menu
          </a>
        </div>
      </section>

      <section className="menuSection" id="menu">
        <div className="sectionHeading">
          <p className="eyebrow">Menu unggulan</p>
          <h2>Satu menu andalan, dibuat hangat saat dipesan.</h2>
        </div>

                <div className="menuGrid singleMenuGrid">
          {menuItems.map((item, index) => (
            <article className="menuCard featuredMenuCard" key={item.name}>
              <div className="menuCardTop">
                <div>
                  <span>{item.label}</span>
                  <h3>{item.name}</h3>
                </div>
              </div>

              <div className="productVisual">
                <span>{index + 1}</span>
              </div>

              <div className="menuCardBottom">
                <p>{item.description}</p>

                <div className="priceAction">
                  <span>Harga terjangkau</span>
                  <strong>{item.price}</strong>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
            <section className="strengthSection">
        <div className="sectionHeading">
          <p className="eyebrow">Kenapa 3F</p>
          <h2>Sederhana, hangat, dan dibuat serius.</h2>
        </div>

        <div className="strengthGrid">
          {strengths.map((strength) => (
            <article className="strengthCard" key={strength}>
              <span>✓</span>
              <p>{strength}</p>
            </article>
          ))}
        </div>
      </section>
            <section className="locationSection" id="lokasi">
        <div className="locationCopy">
          <p className="eyebrow">Lokasi & jam buka</p>
          <h2>Ambil langsung atau pesan dulu lewat WhatsApp.</h2>
          <p>
            Simpan nomor Martabak Mesir 3F agar mudah pesan lagi. Data alamat dan maps
            masih placeholder, nanti tinggal diganti saat data asli sudah siap.
          </p>
        </div>

        <div className="infoPanel">
          <div>
            <strong>Alamat</strong>
            <span>{businessAddress}</span>
          </div>

          <div>
            <strong>Jam buka</strong>
            <span>{businessHours}</span>
          </div>

          <a href={mapsUrl} target="_blank" rel="noreferrer">
            Buka Google Maps
          </a>
        </div>
      </section>

      <section className="finalCta">
        <h2>Siap pesan Martabak Mesir 3F hari ini?</h2>
        <p>Tekan tombol di bawah, pesan otomatis akan terbuka di WhatsApp.</p>

        <a className="primaryButton" href={whatsappUrl} target="_blank" rel="noreferrer">
          Pesan sekarang
        </a>
      </section>
            <footer className="footer">
        <span>{brandName}</span>

        <div>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </footer>
    </main>
  )
}

export default App
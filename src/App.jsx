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
    name: 'Martabak Mesir Original',
    description: 'Kulit renyah, isian daging berbumbu, telur, daun bawang, dan kuah kari.',
    price: 'Rp25.000',
    label: 'Favorit',
  },
  {
    name: 'Martabak Mesir Spesial',
    description: 'Porsi lebih tebal dengan tambahan isian dan rasa gurih yang lebih kuat.',
    price: 'Rp32.000',
    label: 'Best Seller',
  },
  {
    name: 'Martabak Mesir Keju',
    description: 'Perpaduan gurih khas martabak Mesir dengan lembutnya keju.',
    price: 'Rp35.000',
    label: 'Baru',
  },
  {
    name: 'Martabak Mini Mesir',
    description: 'Ukuran kecil untuk cemilan sore, tetap renyah dan hangat.',
    price: 'Rp15.000',
    label: 'Snack',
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
          <h2>Pilih martabak favoritmu.</h2>
        </div>

        <div className="menuGrid">
          {menuItems.map((item, index) => (
            <article className="menuCard" key={item.name}>
              <div className="menuCardTop">
                <div>
                  <h3>{item.name}</h3>
                  <span>{item.label}</span>
                </div>
              </div>

              <div className="productVisual">
                <span>{index + 1}</span>
              </div>

              <div className="menuCardBottom">
                <p>{item.description}</p>
                <strong>{item.price}</strong>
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
import './App.css'
import { businessInfo, menuItems, strengths } from './data/landingData'
import martabakImage from './assets/martabak-mesir.png'

const whatsappUrl = `https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent(
  businessInfo.whatsappMessage,
)}`

function App() {
  return (
    <main className="page">
      <header className="header">
        <a href="#" className="brand">
          <span className="brandMark">3F</span>
          <span>{businessInfo.brandName}</span>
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

        <h1>
          Martabak Mesir hangat untuk sore yang lebih gurih.
          <span> Pesan cepat, makan puas.</span>
        </h1>

        <p className="heroText">
          Nikmati martabak Mesir dengan kulit renyah, isian tebal, dan bumbu cuka
          yang harum. Dibuat saat dipesan agar sampai ke meja tetap fresh.
        </p>

        <div className="heroActions">
          <a className="primaryButton" href={whatsappUrl} target="_blank" rel="noreferrer">
            Order via WhatsApp
          </a>

          
        </div>
      </section>

      <section className="menuSection" id="menu">
        <div className="sectionHeading menuHeading">
          <p className="eyebrow">Menu utama kami</p>
          <h2>Martabak Mesir isi ayam.</h2>
        </div>

                <div className="menuGrid singleMenuGrid">
          {menuItems.map((item) => (
            <article className="menuCard featuredMenuCard" key={item.name}>
              <div className="menuCardTop">
                <div>
                  <span>{item.label}</span>
                  <h3>{item.name}</h3>
                </div>
              </div>

              <div className="productVisual productPhoto">
                <img src={martabakImage} alt={item.name} />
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
          <p className="eyebrow">Lokasi & sistem pesanan</p>
          <h2>Pesan online, kami antar sesuai jadwal.</h2>
          <p>
            Martabak Mesir 3F melayani pesanan dalam jumlah banyak. Konfirmasi jumlah,
            alamat pengantaran, dan jadwal antar langsung lewat WhatsApp.
          </p>
        </div>

                <div className="infoPanel">
          <div>
            <strong>Alamat</strong>
            <span>{businessInfo.address}</span>
          </div>

          <div>
            <strong>Sistem pesanan</strong>
            <span>{businessInfo.hours}</span>
          </div>

          <iframe
            className="mapFrame"
            src={businessInfo.mapsEmbedUrl}
            title="Lokasi Martabak Mesir 3F"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <a href={businessInfo.mapsUrl} target="_blank" rel="noreferrer">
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
        <span>{businessInfo.brandName}</span>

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

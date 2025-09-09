<template>
  <div class="main-content">
    <!-- Hero Section -->
    <section
      class="hero-section-bg"
      style="background-image: url('/viewAtas.png')"
    >
      <div class="hero-overlay">
        <div class="container">
          <div class="row align-items-center min-vh-75">
            <div class="col-lg-6">
              <div class="fade-in">
                <h1 class="display-3 fw-bold text-white mb-4">
                  Selamat Datang di<br />
                  <span style="color: var(--secondary-color)"
                    >Padukuhan Krapakan</span
                  >
                </h1>
                <p class="lead text-white-50 mb-5">
                  Portal resmi Padukuhan Krapakan, Kelurahan Caturharjo,
                  Kapanewon Pandak, Kabupaten Bantul, Daerah Istimewa
                  Yogyakarta. Temukan informasi terkini tentang kehidupan
                  masyarakat dan berbagai kegiatan di padukuhan kami.
                </p>
                <div
                  class="d-flex gap-4 flex-wrap justify-content-center justify-lg-start"
                >
                  <router-link to="/profile" class="hero-btn hero-btn-primary">
                    <div class="btn-content">
                      <i class="fas fa-info-circle me-2"></i>
                      <span>Pelajari Lebih Lanjut..</span>
                    </div>
                    <div class="btn-glow"></div>
                  </router-link>
                  <a
                    href="https://www.youtube.com/watch?v=5xRpXy1UAJ4"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="hero-btn hero-btn-youtube"
                  >
                    <div class="btn-content">
                      <i class="fab fa-youtube me-2"></i>
                      <span>Tonton</span>
                    </div>
                    <div class="btn-glow"></div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sambutan Kepala Dukuh -->
    <section class="py-5" style="background: var(--soft-green)">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold" style="color: var(--primary-color)">
            Sambutan Kepala Dukuh
          </h2>
          <div
            class="divider mx-auto"
            style="
              width: 80px;
              height: 3px;
              background: var(--secondary-color);
              border-radius: 3px;
            "
          ></div>
        </div>

        <div class="row justify-content-center">
          <div class="col-lg-10">
            <div class="welcome-card-modern">
              <div class="welcome-pattern"></div>
              <div class="row align-items-center">
                <div class="col-md-4 text-center">
                  <div class="leader-photo-container">
                    <div class="leader-photo">
                      <i class="fas fa-user-tie"></i>
                    </div>
                  </div>
                  <div class="leader-info">
                    <h5 class="leader-name">Bapak Wahyu Tri Cahyono</h5>
                    <p class="leader-title">Kepala Dukuh Krapakan</p>
                    <div class="leader-social"></div>
                  </div>
                </div>
                <div class="col-md-8">
                  <div class="welcome-content">
                    <div class="quote-icon">
                      <i class="fas fa-quote-left"></i>
                    </div>
                    <div class="welcome-text">
                      <p class="welcome-greeting">
                        Assalamu'alaikum warahmatullahi wabarakatuh
                      </p>
                      <p class="welcome-message">
                        Selamat datang di website resmi Padukuhan Krapakan.
                        Sebagai Kepala Dukuh, saya mengundang seluruh masyarakat
                        untuk bersama-sama membangun padukuhan yang maju,
                        sejahtera, dan berbudaya.
                      </p>
                      <p class="welcome-closing">
                        Mari kita jaga kerukunan, gotong royong, dan semangat
                        kebersamaan untuk kemajuan Padukuhan Krapakan yang kita
                        cintai.
                      </p>
                    </div>
                    <div class="welcome-signature">
                      <div class="signature-line"></div>
                      <p class="signature-text">
                        Hormat kami,<br /><strong>Kepala Dukuh Krapakan</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Organisasi di Padukuhan -->
    <section class="py-5" style="background: var(--bg-light)">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold" style="color: var(--primary-color)">
            Organisasi Masyarakat
          </h2>
          <p class="text-muted lead">
            Berbagai organisasi yang aktif dalam pengembangan dan pemberdayaan
            masyarakat Padukuhan Krapakan
          </p>
          <div
            class="divider mx-auto mb-0"
            style="
              width: 80px;
              height: 3px;
              background: var(--secondary-color);
              border-radius: 3px;
            "
          ></div>
        </div>

        <div class="row justify-content-center g-4">
          <div class="col-lg-6 col-md-6 mb-4">
            <div class="org-card-modern">
              <div class="org-icon-container">
                <div class="org-icon secondary">
                  <img src="/PKK.png" alt="PKK" class="org-image" />
                </div>
              </div>
              <div class="org-content">
                <h4 class="org-title">PKK</h4>
                <p class="org-subtitle">Pemberdayaan Kesejahteraan Keluarga</p>
                <p class="org-description">
                  Organisasi yang memberdayakan perempuan untuk meningkatkan
                  kesejahteraan keluarga dan mengembangkan potensi masyarakat
                </p>
                <div class="org-status"></div>
              </div>
            </div>
          </div>

          <div class="col-lg-6 col-md-6 mb-4">
            <div class="org-card-modern">
              <div class="org-icon-container">
                <div class="org-icon info">
                  <img
                    src="/PKK.png"
                    alt="Krapakan Bermuda"
                    class="org-image"
                  />
                </div>
              </div>
              <div class="org-content">
                <h4 class="org-title">Krapakan Bermuda</h4>
                <p class="org-subtitle">Organisasi Kepemudaan</p>
                <p class="org-description">
                  Organisasi pemuda yang bergerak dalam bidang sosial, olahraga,
                  seni budaya, dan pengembangan kreativitas generasi muda
                </p>
                <div class="org-status"></div>
              </div>
            </div>
          </div>

          <div class="col-lg-6 col-md-6 mb-4">
            <div class="org-card-modern">
              <div class="org-icon-container">
                <div class="org-icon accent">
                  <img src="/Dampulan.png" alt="Dampulan" class="org-image" />
                </div>
              </div>
              <div class="org-content">
                <h4 class="org-title">Muda Mudi Dampulan</h4>
                <p class="org-subtitle">Organisasi Kepemudaan</p>
                <p class="org-description">
                  Organisasi pemuda yang bergerak dalam bidang sosial, olahraga,
                  seni budaya, dan pengembangan kreativitas generasi muda
                </p>
                <div class="org-status"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Sections -->
    <section class="py-5" style="background: white">
      <div class="container">
        <div class="text-center mb-5">
          <h2 class="fw-bold" style="color: var(--primary-color)">
            Layanan Utama
          </h2>
          <p class="text-muted lead">
            Informasi dan layanan penting untuk kemudahan masyarakat Padukuhan
            Krapakan
          </p>
          <div
            class="divider mx-auto"
            style="
              width: 80px;
              height: 3px;
              background: var(--secondary-color);
              border-radius: 3px;
            "
          ></div>
        </div>

        <div class="row g-4">
          <div class="col-lg-4 mb-4">
            <div class="service-card-modern">
              <div class="service-content">
                <h4 class="service-title">
                  Profile Padukuhan
                </h4>
                <p class="service-description">
                  Jelajahi profil lengkap Padukuhan Krapakan dengan data
                  demografis, statistik penduduk, mata pencaharian, dan
                  informasi penting lainnya.
                </p>
                <div class="service-features">
                  <span class="feature-tag"
                    ><i class="fas fa-chart-pie me-1"></i>Data Demografis</span
                  >
                  <span class="feature-tag"
                    ><i class="fas fa-briefcase me-1"></i>Mata Pencaharian</span
                  >
                </div>
                <router-link to="/profile" class="service-btn">
                  <span>Lihat Profile</span>
                  <i class="fas fa-arrow-right"></i>
                </router-link>
              </div>
            </div>
          </div>

          <div class="col-lg-4 mb-4">
            <div class="service-card-modern">
              <div class="service-content">
                <h4 class="service-title">
                  Kegiatan Masyarakat
                </h4>
                <p class="service-description">
                  Berbagai kegiatan rutin dan acara khusus yang melibatkan
                  seluruh masyarakat untuk mempererat silaturahmi dan gotong
                  royong.
                </p>
                <div class="service-features">
                  <span class="feature-tag"
                    ><i class="fas fa-users me-1"></i>Kegiatan Rutin</span
                  >
                  <span class="feature-tag"
                    ><i class="fas fa-calendar-star me-1"></i>Acara Khusus</span
                  >
                  <span class="feature-tag"
                    ><i class="fas fa-handshake me-1"></i>Gotong Royong</span
                  >
                </div>
                <router-link to="/kegiatan" class="service-btn">
                  <span>Lihat Kegiatan</span>
                  <i class="fas fa-arrow-right"></i>
                </router-link>
              </div>
            </div>
          </div>

          <div class="col-lg-4 mb-4">
            <div class="service-card-modern">
              <div class="service-content">
                <h4 class="service-title">
                  Tempat & Layanan
                </h4>
                <p class="service-description">
                  Fasilitas umum dan layanan yang tersedia di padukuhan untuk
                  mendukung kehidupan sehari-hari masyarakat yang berkualitas.
                </p>
                <div class="service-features">
                  <span class="feature-tag"
                    ><i class="fas fa-home me-1"></i>Fasilitas Umum</span
                  >
                  <span class="feature-tag"
                    ><i class="fas fa-hands-helping me-1"></i>Layanan
                    Publik</span
                  >
                  <span class="feature-tag"
                    ><i class="fas fa-map-marked-alt me-1"></i>Lokasi
                    Strategis</span
                  >
                </div>
                <router-link to="/fasilitas" class="service-btn">
                  <span>Lihat Fasilitas</span>
                  <i class="fas fa-arrow-right"></i>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-5" style="background: var(--primary-color)">
      <div class="container text-center">
        <h2 class="display-5 fw-bold mb-4 text-white">
          Mari Berpartisipasi dalam Pembangunan
        </h2>
        <p class="lead mb-5 text-white-50">
          Bersama-sama kita membangun padukuhan yang lebih baik untuk generasi
          mendatang. Setiap kontribusi Anda sangat berarti bagi kemajuan
          masyarakat.
        </p>
        <router-link
          to="/kontak"
          class="btn btn-lg"
          style="background: var(--accent-color); color: white; border: none"
        >
          <i class="fas fa-handshake me-2"></i>Bergabung dengan Kami
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: "HomeView",
};
</script>

<style scoped>
.hero-section {
  position: relative;
  min-height: 90vh;
  display: flex;
  align-items: center;
  color: white;
  overflow: hidden;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-attachment: fixed;
}

.hero-background::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><polygon fill="%23ffffff08" points="0,1000 1000,1000 1000,0 500,500"/></svg>');
  background-size: 100px 100px;
  animation: moveBackground 20s linear infinite;
}

@keyframes moveBackground {
  0% {
    transform: translateX(0) translateY(0);
  }
  100% {
    transform: translateX(-100px) translateY(-100px);
  }
}

.hero-content {
  position: relative;
  z-index: 2;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.2;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.text-gradient {
  background: linear-gradient(135deg, #ffd700, #ff8c00);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: inline-block;
}

.hero-subtitle {
  font-size: 1.25rem;
  opacity: 0.9;
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
  line-height: 1.6;
}

.hero-buttons .btn {
  padding: 1rem 2rem;
  font-weight: 600;
  border-radius: 50px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.floating-icon {
  position: relative;
  display: inline-block;
}

.hero-icon {
  font-size: 8rem;
  opacity: 0.9;
  color: rgba(255, 255, 255, 0.8);
  filter: drop-shadow(0 0 30px rgba(255, 255, 255, 0.3));
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(5deg);
  }
  66% {
    transform: translateY(-10px) rotate(-5deg);
  }
}

.stats-section {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
}

.stat-card {
  padding: 2rem;
  border-radius: 20px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  height: 100%;
}

.stat-card:hover {
  transform: translateY(-10px) scale(1.05);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

.stat-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
  box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 0.5rem;
  background: linear-gradient(135deg, #667eea, #764ba2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.stat-label {
  font-size: 1rem;
  font-weight: 600;
  opacity: 0.8;
  margin-bottom: 0;
}

.feature-card {
  border: none;
  border-radius: 20px;
  overflow: hidden;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

.feature-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

.feature-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  background: linear-gradient(
    135deg,
    var(--icon-color, #667eea),
    var(--icon-color-dark, #764ba2)
  );
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.feature-card:nth-child(1) .feature-icon {
  --icon-color: #667eea;
  --icon-color-dark: #764ba2;
}

.feature-card:nth-child(2) .feature-icon {
  --icon-color: #11998e;
  --icon-color-dark: #38ef7d;
}

.feature-card:nth-child(3) .feature-icon {
  --icon-color: #ffecd2;
  --icon-color-dark: #fcb69f;
}

.cta-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  position: relative;
  overflow: hidden;
}

.cta-section::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.1);
  z-index: 1;
}

.cta-section .container {
  position: relative;
  z-index: 2;
}

.min-vh-75 {
  min-height: 75vh;
}

/* Mobile Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-subtitle {
    font-size: 1.1rem;
  }

  .hero-icon {
    font-size: 5rem;
  }

  .stat-number {
    font-size: 2rem;
  }

  .hero-buttons {
    flex-direction: column;
  }

  .hero-buttons .btn {
    margin-bottom: 1rem;
  }
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 2rem;
  }

  .stat-card {
    padding: 1.5rem;
  }

  .stat-icon {
    width: 60px;
    height: 60px;
    font-size: 1.5rem;
  }
}
</style>

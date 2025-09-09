<template>
  <nav class="modern-navbar navbar navbar-expand-lg sticky-top">
    <div class="container">
      <router-link class="navbar-brand fw-bold" to="/" @click="closeNavbar">
        <div class="d-flex align-items-center">
          <div class="logo-container me-3" style="width: 40px; height: 40px">
            <img
              src="/caturharjo.png"
              alt="Logo Caturharjo"
              style="width: 100%; height: 100%; object-fit: contain"
            />
          </div>
          <div class="brand-text">
            <div
              class="brand-name fw-bold"
              style="color: var(--secondary-color)"
            >
              Padukuhan Krapakan
            </div>
            <small class="brand-subtitle text-muted"
              >Kelurahan Caturharjo</small
            >
          </div>
        </div>
      </router-link>

      <button
        class="navbar-toggler border-0"
        type="button"
        ref="navbarToggler"
        @click="toggleNavbar"
      >
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item">
            <router-link
              class="modern-nav-link nav-link"
              to="/"
              exact-active-class="active"
              @click="closeNavbar"
            >
              <div class="nav-link-content">
                <span>Beranda</span>
              </div>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              class="modern-nav-link nav-link"
              to="/profile"
              active-class="active"
              @click="closeNavbar"
            >
              <div class="nav-link-content">
                <span>Profile</span>
              </div>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              class="modern-nav-link nav-link"
              to="/peta-dusun"
              active-class="active"
              @click="closeNavbar"
            >
              <div class="nav-link-content">
                <span>Peta Dusun</span>
              </div>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              class="modern-nav-link nav-link"
              to="/fasilitas"
              active-class="active"
              @click="closeNavbar"
            >
              <div class="nav-link-content">
                <span>Tempat dan Layanan</span>
              </div>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              class="modern-nav-link nav-link"
              to="/kegiatan"
              active-class="active"
              @click="closeNavbar"
            >
              <div class="nav-link-content">
                <span>Kegiatan</span>
              </div>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link
              class="modern-nav-link nav-link"
              to="/kontak"
              active-class="active"
              @click="closeNavbar"
            >
              <div class="nav-link-content">
                <span>Kontak</span>
              </div>
            </router-link>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
export default {
  name: "NavbarComponent",
  methods: {
    closeNavbar() {
      // Tutup navbar mobile secara otomatis ketika link diklik
      const navbarCollapse = document.getElementById("navbarNav");
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        // Menggunakan class manipulation langsung karena lebih reliable
        navbarCollapse.classList.remove("show");

        // Tambahkan class collapsing untuk animasi
        navbarCollapse.classList.add("collapsing");

        // Hapus class collapsing setelah animasi selesai
        setTimeout(() => {
          navbarCollapse.classList.remove("collapsing");
        }, 350);

        // Update aria-expanded pada toggle button
        const toggler = this.$refs.navbarToggler;
        if (toggler) {
          toggler.setAttribute("aria-expanded", "false");
          toggler.classList.add("collapsed");
        }
      }
    },
    toggleNavbar(event) {
      // Stop default behavior
      event.preventDefault();
      event.stopPropagation();

      const navbarCollapse = document.getElementById("navbarNav");
      const toggler = this.$refs.navbarToggler;

      if (navbarCollapse) {
        if (navbarCollapse.classList.contains("show")) {
          // Tutup navbar
          navbarCollapse.classList.remove("show");
          navbarCollapse.classList.add("collapsing");

          setTimeout(() => {
            navbarCollapse.classList.remove("collapsing");
          }, 350);

          if (toggler) {
            toggler.setAttribute("aria-expanded", "false");
            toggler.classList.add("collapsed");
          }
        } else {
          // Buka navbar
          navbarCollapse.classList.remove("collapsing");
          navbarCollapse.classList.add("show");

          if (toggler) {
            toggler.setAttribute("aria-expanded", "true");
            toggler.classList.remove("collapsed");
          }
        }
      }
    },
  },
  mounted() {
    // Tutup navbar ketika user klik di luar navbar
    document.addEventListener("click", (event) => {
      const navbar = document.querySelector(".navbar-collapse");
      const toggler = document.querySelector(".navbar-toggler");
      const navbarBrand = document.querySelector(".navbar-brand");

      if (navbar && navbar.classList.contains("show")) {
        // Jika klik di luar navbar, toggler, dan brand
        if (
          !navbar.contains(event.target) &&
          !toggler.contains(event.target) &&
          !navbarBrand.contains(event.target)
        ) {
          this.closeNavbar();
        }
      }
    });

    // Initialize toggle state
    const toggler = this.$refs.navbarToggler;
    if (toggler) {
      toggler.setAttribute("aria-expanded", "false");
      toggler.classList.add("collapsed");
    }
  },
};
</script>

<style scoped>
/* Use modern navbar styles from modern-theme.css */
.navbar-brand {
  font-size: 1.2rem;
  transition: all 0.3s ease;
  text-decoration: none !important;
  color: var(--text-dark) !important;
}

.navbar-brand:hover {
  text-decoration: none !important;
  color: var(--primary-color) !important;
}

.navbar-brand .brand-name {
  font-size: 1.1rem;
  line-height: 1.2;
}

.navbar-brand .brand-subtitle {
  font-size: 0.8rem;
  line-height: 1;
}

.nav-link-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.nav-link-content i {
  font-size: 0.9rem;
}

.nav-link-content span {
  font-size: 0.9rem;
}

.navbar-brand:hover {
  transform: scale(1.05);
}

.brand-icon {
  width: 50px;
  height: 50px;
  background: var(--secondary-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
  box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.2;
}

.brand-subtitle {
  font-size: 0.8rem;
  opacity: 0.8;
  font-weight: 400;
}

.nav-link {
  position: relative;
  border-radius: 25px;
  margin: 0 0.25rem;
  padding: 0.75rem 1.5rem !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: transparent;
  overflow: hidden;
}

.nav-link::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.1);
  transform: scaleX(0);
  transition: transform 0.3s ease;
  transform-origin: left;
}

.nav-link:hover::before {
  transform: scaleX(1);
}

.nav-link:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.nav-link.active {
  background: rgba(255, 255, 255, 0.2);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transform: translateY(-1px);
}

.nav-link-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  z-index: 1;
}

.nav-link-content i {
  font-size: 1rem;
  transition: transform 0.3s ease;
}

.nav-link:hover .nav-link-content i {
  transform: scale(1.2);
}

.nav-link-content span {
  font-weight: 600;
  font-size: 0.9rem;
}

.navbar-toggler {
  border: none;
  padding: 0.5rem;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.1);
  transition: all 0.3s ease;
}

.navbar-toggler:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.1);
}

.navbar-toggler:focus {
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.2);
}

/* Mobile Responsive */
@media (max-width: 991px) {
  .navbar-collapse {
    background: var(--primary-color);
    margin-top: 1rem;
    padding: 1rem;
    border-radius: 15px;
    backdrop-filter: blur(15px);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  }

  .nav-link {
    margin: 0.25rem 0;
    text-align: center;
  }

  .brand-icon {
    width: 40px;
    height: 40px;
    font-size: 1.2rem;
  }

  .brand-name {
    font-size: 1.1rem;
  }

  .brand-subtitle {
    font-size: 0.75rem;
  }
}

/* Animation for active states */
@keyframes pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
  100% {
    transform: scale(1);
  }
}

.nav-link.active .nav-link-content i {
  animation: pulse 2s infinite;
}
</style>

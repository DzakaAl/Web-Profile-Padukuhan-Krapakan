<template>
  <footer class="modern-footer">
    <div class="container">
      <div class="row">
        <div class="col-md-4 mb-4">
          <div class="d-flex align-items-center mb-3">
            <div class="logo-container me-3" style="width: 45px; height: 45px">
              <img
                src="/caturharjo.png"
                alt="Logo Caturharjo"
                style="width: 100%; height: 100%; object-fit: contain"
              />
            </div>
            <div>
              <h5 class="mb-0">Padukuhan Krapakan</h5>
              <p class="mb-0 small">Kelurahan Caturharjo</p>
            </div>
          </div>
          <p class="text-muted mb-3">
            Desa yang maju dan sejahtera dengan masyarakat yang gotong royong
            dan berbudaya.
          </p>
        </div>

        <div class="col-md-4 mb-4">
          <h6 class="mb-3">Menu</h6>
          <div class="row">
            <div class="col-6">
              <ul class="list-unstyled">
                <li>
                  <router-link to="/" class="text-decoration-none"
                    >Beranda</router-link
                  >
                </li>
                <li>
                  <router-link to="/profile" class="text-decoration-none"
                    >Profile</router-link
                  >
                </li>
                <li>
                  <router-link to="/fasilitas" class="text-decoration-none"
                    >Fasilitas</router-link
                  >
                </li>
              </ul>
            </div>
            <div class="col-6">
              <ul class="list-unstyled">
                <li>
                  <router-link to="/kegiatan" class="text-decoration-none"
                    >Kegiatan</router-link
                  >
                </li>
                <li>
                  <router-link to="/peta-dusun" class="text-decoration-none"
                    >Peta Dusun</router-link
                  >
                </li>
                <li>
                  <router-link to="/kontak" class="text-decoration-none"
                    >Kontak</router-link
                  >
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div class="col-md-4 mb-4">
          <h6 class="mb-3">Kontak</h6>
          <div class="contact-info">
            <div class="contact-item d-flex align-items-start mb-2">
              <i class="fas fa-map-marker-alt me-2 mt-1"></i>
              <span>Krapakan, Caturharjo, Pandak</span>
            </div>
            <div class="contact-item d-flex align-items-center mb-2">
              <i class="fas fa-phone me-2"></i>
              <a href="tel:085875109561" class="text-decoration-none"
                >085875109561</a
              >
            </div>
            <div class="contact-item d-flex align-items-center mb-2">
              <i class="fas fa-envelope me-2"></i>
              <a
                href="mailto:kepala.dukuh@padukuhankrapakan.my.id"
                class="text-decoration-none contact-email"
              >
                kepala.dukuh@padukuhankrapakan.my.id
              </a>
            </div>
          </div>
          <div class="social-links mt-3">
            <a
              href="javascript:void(0)"
              class="text-decoration-none me-2"
              title="Facebook"
              ><i class="fab fa-facebook-f"></i
            ></a>
            <a
              href="javascript:void(0)"
              class="text-decoration-none me-2"
              title="Instagram"
              ><i class="fab fa-instagram"></i
            ></a>
            <a
              href="javascript:void(0)"
              class="text-decoration-none me-2"
              title="Twitter"
              ><i class="fab fa-twitter"></i
            ></a>
            <a
              href="javascript:void(0)"
              class="text-decoration-none"
              title="YouTube"
              ><i class="fab fa-youtube"></i
            ></a>
          </div>
        </div>
      </div>

      <hr class="my-4" />

      <div class="row align-items-center">
        <div class="col-md-6">
          <p class="mb-0 small">
            &copy; 2025 Padukuhan Krapakan, Caturharjo. All rights reserved.
          </p>
        </div>
        <div class="col-md-6 text-md-end">
          <p class="mb-0 small text-muted">
            Kepala Dukuh: Bp. Wahyu Tri Cahyono
          </p>
        </div>
      </div>
    </div>
  </footer>
</template>

<script>
export default {
  name: "FooterComponent",
};
</script>

<style scoped>
.modern-footer {
  background: var(--primary-color);
  color: white;
  padding: 40px 0 20px;
  margin-top: auto;
}

.modern-footer h5,
.modern-footer h6 {
  color: var(--bg-primary);
  font-weight: 600;
}

.modern-footer .text-muted {
  color: rgba(255, 255, 255, 0.8) !important;
}

.modern-footer a {
  color: rgba(255, 255, 255, 0.9);
  transition: color 0.3s ease;
}

.modern-footer a:hover {
  color: var(--bg-primary);
}

/* Router Link Styling */
.modern-footer .router-link-active {
  color: var(--bg-primary) !important;
  font-weight: 600;
}

.modern-footer ul li {
  margin-bottom: 0.5rem;
}

.modern-footer ul li a,
.modern-footer ul li .router-link-active {
  color: rgba(255, 255, 255, 0.9);
  transition: all 0.3s ease;
  display: inline-block;
  padding: 0.25rem 0;
}

.modern-footer ul li a:hover,
.modern-footer ul li .router-link-active:hover {
  color: var(--bg-primary);
  transform: translateX(5px);
}

.contact-info p {
  margin-bottom: 0.5rem;
  color: rgba(255, 255, 255, 0.9);
}

.contact-item {
  margin-bottom: 0.75rem;
  line-height: 1.4;
}

.contact-item i {
  color: var(--bg-primary);
  width: 16px;
  flex-shrink: 0;
}

.contact-item span,
.contact-item a {
  color: rgba(255, 255, 255, 0.9);
  word-break: break-word;
}

.contact-item a:hover {
  color: var(--bg-primary);
}

.contact-email {
  font-size: 0.9rem;
  line-height: 1.3;
}

.social-links a {
  display: inline-block;
  width: 35px;
  height: 35px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  text-align: center;
  line-height: 35px;
  transition: all 0.3s ease;
}

.social-links a:hover {
  background: var(--bg-primary);
  color: var(--primary-color) !important;
  transform: translateY(-2px);
}

.modern-footer hr {
  border-color: rgba(255, 255, 255, 0.3);
}

.modern-icon-circle {
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .modern-footer {
    padding: 30px 0 15px;
  }

  .modern-footer .col-md-4 {
    margin-bottom: 1.5rem;
  }

  .contact-item {
    margin-bottom: 0.5rem;
  }

  .contact-email {
    font-size: 0.85rem;
  }

  .social-links {
    text-align: center;
    margin-top: 1rem;
  }

  .social-links a {
    width: 30px;
    height: 30px;
    line-height: 30px;
    margin: 0 0.5rem 0.5rem 0;
  }

  .col-md-6.text-md-end {
    text-align: center !important;
    margin-top: 0.5rem;
  }
}

@media (max-width: 576px) {
  .modern-footer h5 {
    font-size: 1.1rem;
  }

  .modern-footer h6 {
    font-size: 1rem;
    margin-bottom: 1rem;
  }

  .contact-item {
    margin-bottom: 0.75rem;
  }

  .logo-container {
    width: 40px !important;
    height: 40px !important;
  }

  .text-muted {
    font-size: 0.9rem;
  }
}
</style>

<template>
  <div class="main-content">
    <!-- Modern Header -->
    <div style="background: var(--primary-color)" class="text-white">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-12 text-center text-white py-5">
            <div class="fade-in">
              <h1 class="display-4 fw-bold mb-3">
                Peta Dusun
              </h1>
              <p class="lead">
                Peta wilayah dan informasi administrasi Padukuhan Krapakan
                dengan pembagian RT dan batas wilayah.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="container py-5">
      <!-- Loading State -->
      <div v-if="loading" class="text-center py-5">
        <div
          class="spinner-border"
          style="color: var(--primary-color)"
          role="status"
        >
          <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3">Memuat data...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="alert alert-danger modern-card">
        <i class="fas fa-exclamation-triangle me-2"></i>
        {{ error }}
      </div>

      <!-- Peta Dusun Content -->
      <div v-else class="row">
        <!-- Main Content Area -->
        <div class="col-lg-8">
          <div class="row g-4">
            <!-- Peta Wilayah Utama -->
            <div class="col-12 mb-4">
              <div class="service-card-modern">
                <div class="service-content">
                  <h4 class="service-title">
                    Peta Wilayah
                    Padukuhan Krapakan
                  </h4>
                  <div class="map-container mt-4 mb-3">
                    <div
                      id="leaflet-map"
                      style="height: 400px; width: 100%; border-radius: 8px"
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Batas Wilayah -->
            <div class="col-12 mb-4">
              <div class="service-card-modern">
                <div class="service-content">
                  <h4 class="service-title">
                    Batas Wilayah
                  </h4>
                  <p class="service-description">
                    Informasi batas-batas wilayah Padukuhan Krapakan dengan
                    dusun dan kelurahan sekitar.
                  </p>

                  <div class="border-info-grid mt-3">
                    <div class="border-item">
                      <div class="border-direction">Utara</div>
                      <div class="border-detail">Padukuhan Mangiran</div>
                    </div>
                    <div class="border-item">
                      <div class="border-direction">Selatan</div>
                      <div class="border-detail">Padukuhan Puluhan Lor</div>
                    </div>
                    <div class="border-item">
                      <div class="border-direction">Timur</div>
                      <div class="border-detail">Padukuhan Tegal Layang</div>
                    </div>
                    <div class="border-item">
                      <div class="border-direction">Barat</div>
                      <div class="border-detail">Kelurahan Tegal Sempu</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sidebar with Administrative Info -->
        <div class="col-lg-4">
          <div class="sidebar-sticky">
            <!-- Informasi Administratif -->
            <div class="service-card-modern mb-4">
              <div class="service-content">
                <h4 class="service-title">
                  Informasi Administratif
                </h4>
                <p class="service-description mb-3">
                  Data administratif wilayah Padukuhan Krapakan
                </p>

                <div class="admin-info-list">
                  <div class="admin-info-item">
                    <div class="info-label">Kelurahan</div>
                    <div class="info-value">Caturharjo</div>
                  </div>
                  <div class="admin-info-item">
                    <div class="info-label">Kecamatan</div>
                    <div class="info-value">Pandak</div>
                  </div>
                  <div class="admin-info-item">
                    <div class="info-label">Kabupaten</div>
                    <div class="info-value">Bantul</div>
                  </div>
                  <div class="admin-info-item">
                    <div class="info-label">Provinsi</div>
                    <div class="info-value">D.I. Yogyakarta</div>
                  </div>
                  <div class="admin-info-item">
                    <div class="info-label">Kode Pos</div>
                    <div class="info-value">55761</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Legenda RT -->
            <div class="service-card-modern mb-4">
              <div class="service-content">
                <h5 class="service-title">
                  Legenda
                </h5>
                <div class="rt-legend mt-3">
                  <div class="legend-item">
                    <div
                      class="legend-color"
                      style="background-color: #fd7e14"
                    ></div>
                    <div class="legend-info">
                      <div class="legend-label">RT 01</div>
                      <div class="legend-detail">Krapakan Barat (41 KK)</div>
                    </div>
                  </div>
                  <div class="legend-item">
                    <div
                      class="legend-color"
                      style="background-color: #28a745"
                    ></div>
                    <div class="legend-info">
                      <div class="legend-label">RT 02</div>
                      <div class="legend-detail">Krapakan Utara (38 KK)</div>
                    </div>
                  </div>
                  <div class="legend-item">
                    <div
                      class="legend-color"
                      style="background-color: #007bff"
                    ></div>
                    <div class="legend-info">
                      <div class="legend-label">RT 03</div>
                      <div class="legend-detail">Krapakan Tengah (52 KK)</div>
                    </div>
                  </div>
                  <div class="legend-item">
                    <div
                      class="legend-color"
                      style="background-color: #dc3545"
                    ></div>
                    <div class="legend-info">
                      <div class="legend-label">RT 04</div>
                      <div class="legend-detail">Krapakan Selatan (45 KK)</div>
                    </div>
                  </div>
                </div>

                <!-- Legenda Fasilitas -->
                <div class="mt-3 pt-3 border-top">
                  <h6 class="legend-title">
                    Fasilitas Dusun
                  </h6>
                  <div class="facilities-legend">
                    <div class="facility-item">
                      <div class="facility-icon kepala-dukuh"></div>
                      <span class="facility-label">Rumah Kepala Dukuh</span>
                    </div>
                    <div class="facility-item">
                      <div class="facility-icon rt-house"></div>
                      <span class="facility-label">Rumah RT</span>
                    </div>
                    <div class="facility-item">
                      <div class="facility-icon mosque"></div>
                      <span class="facility-label">Masjid</span>
                    </div>
                    <div class="facility-item">
                      <div class="facility-icon sports"></div>
                      <span class="facility-label">Fasilitas Olahraga</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal RT Detail -->
    <div class="modal fade" id="rtModal" tabindex="-1">
      <div class="modal-dialog modal-lg">
        <div class="modal-content modern-modal-clean">
          <div class="modal-header">
            <h5 class="modal-title">
              Detail Wilayah RT
            </h5>
            <button
              type="button"
              class="btn-close"
              data-bs-dismiss="modal"
            ></button>
          </div>
          <div class="modal-body">
            <div class="row g-3">
              <div class="col-md-6">
                <div class="card border-success">
                  <div class="card-header bg-light">
                    <h6 class="mb-0 fw-bold text-success">RT 01</h6>
                  </div>
                  <div class="card-body">
                    <p class="mb-2"><strong>Ketua RT:</strong> Bp. Sutrisno</p>
                    <p class="mb-2"><strong>Jumlah KK:</strong> 45 KK</p>
                    <p class="mb-2"><strong>Area:</strong> Krapakan Selatan</p>
                    <p class="mb-0">
                      <strong>Karakteristik:</strong> Pemukiman Padat
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="card border-success">
                  <div class="card-header bg-light">
                    <h6 class="mb-0 fw-bold text-success">RT 02</h6>
                  </div>
                  <div class="card-body">
                    <p class="mb-2">
                      <strong>Ketua RT:</strong> Bp. Ahmad Wijaya
                    </p>
                    <p class="mb-2"><strong>Jumlah KK:</strong> 52 KK</p>
                    <p class="mb-2"><strong>Area:</strong> Krapakan Tengah</p>
                    <p class="mb-0">
                      <strong>Karakteristik:</strong> Area Campuran
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="card border-success">
                  <div class="card-header bg-light">
                    <h6 class="mb-0 fw-bold text-success">RT 03</h6>
                  </div>
                  <div class="card-body">
                    <p class="mb-2">
                      <strong>Ketua RT:</strong> Bp. Joko Santoso
                    </p>
                    <p class="mb-2"><strong>Jumlah KK:</strong> 38 KK</p>
                    <p class="mb-2"><strong>Area:</strong> Krapakan Utara</p>
                    <p class="mb-0">
                      <strong>Karakteristik:</strong> Area Pertanian
                    </p>
                  </div>
                </div>
              </div>
              <div class="col-md-6">
                <div class="card border-success">
                  <div class="card-header bg-light">
                    <h6 class="mb-0 fw-bold text-success">RT 04</h6>
                  </div>
                  <div class="card-body">
                    <p class="mb-2">
                      <strong>Ketua RT:</strong> Bp. Slamet Riyadi
                    </p>
                    <p class="mb-2"><strong>Jumlah KK:</strong> 41 KK</p>
                    <p class="mb-2"><strong>Area:</strong> Krapakan Barat</p>
                    <p class="mb-0">
                      <strong>Karakteristik:</strong> Area Strategis
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button
              type="button"
              class="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Modal } from "bootstrap";

// Fix untuk icon default Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

export default {
  name: "PetaDusunView",
  data() {
    return {
      loading: false,
      error: null,
      map: null,
    };
  },
  mounted() {
    this.initMap();
  },
  beforeUnmount() {
    if (this.map) {
      this.map.remove();
    }
  },
  methods: {
    initMap() {
      // Koordinat pusat Padukuhan Krapakan (berdasarkan polygon aktual)
      const centerLat = -7.943556;
      const centerLng = 110.26489;

      // Inisialisasi peta dengan zoom disabled
      this.map = L.map("leaflet-map", {
        zoomControl: false, // Tidak ada tombol zoom
        scrollWheelZoom: false, // Tidak bisa zoom dengan scroll
        doubleClickZoom: false, // Tidak bisa zoom dengan double click
        touchZoom: false, // Tidak bisa zoom dengan touch
        boxZoom: false, // Tidak bisa zoom dengan box selection
        keyboard: false, // Tidak bisa zoom dengan keyboard
        dragging: true, // Tetap bisa drag/pan
      }).setView([centerLat, centerLng], 16);

      // Tambahkan tile layer (OpenStreetMap)
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 16,
      }).addTo(this.map);

      // Tambahkan polygon untuk batas wilayah dengan koordinat akurat
      // Format: [latitude, longitude] sesuai data koordinat yang diberikan
      const krapikanBounds = [
        [-7.939951, 110.264511],
        [-7.939861, 110.264769],
        [-7.939845, 110.264912],
        [-7.939829, 110.265282],
        [-7.939819, 110.265556],
        [-7.939812, 110.265766],
        [-7.939798, 110.266733],
        [-7.940044, 110.266731],
        [-7.940048, 110.267049],
        [-7.940386, 110.267067],
        [-7.940787, 110.267064],
        [-7.941122, 110.267039],
        [-7.941239, 110.267031],
        [-7.941431, 110.267004],
        [-7.941533, 110.26696],
        [-7.941757, 110.266828],
        [-7.941859, 110.266759],
        [-7.941892, 110.266737],
        [-7.942016, 110.266679],
        [-7.942148, 110.266632],
        [-7.94226, 110.266592],
        [-7.942321, 110.266569],
        [-7.942453, 110.266541],
        [-7.942502, 110.266608],
        [-7.942528, 110.266639],
        [-7.942544, 110.26665],
        [-7.94256, 110.26665],
        [-7.942801, 110.266598],
        [-7.942926, 110.266793],
        [-7.942932, 110.266798],
        [-7.942942, 110.2668],
        [-7.943091, 110.266789],
        [-7.943465, 110.266719],
        [-7.943475, 110.266714],
        [-7.943482, 110.26671],
        [-7.943495, 110.266324],
        [-7.943489, 110.266196],
        [-7.943457, 110.266056],
        [-7.943418, 110.266015],
        [-7.943395, 110.26601],
        [-7.943378, 110.26601],
        [-7.943366, 110.26601],
        [-7.943355, 110.26596],
        [-7.943408, 110.265942],
        [-7.943864, 110.265778],
        [-7.944411, 110.265597],
        [-7.944553, 110.265553],
        [-7.94576, 110.265171],
        [-7.946066, 110.265118],
        [-7.946137, 110.265292],
        [-7.946367, 110.265249],
        [-7.946399, 110.265345],
        [-7.946568, 110.265834],
        [-7.946036, 110.266016],
        [-7.946081, 110.266077],
        [-7.946166, 110.266656],
        [-7.94615, 110.267007],
        [-7.946218, 110.267265],
        [-7.946268, 110.267462],
        [-7.947831, 110.266926],
        [-7.947997, 110.266858],
        [-7.94804, 110.266654],
        [-7.948065, 110.266534],
        [-7.948085, 110.266418],
        [-7.948114, 110.266326],
        [-7.948145, 110.266197],
        [-7.948158, 110.265953],
        [-7.948162, 110.265788],
        [-7.948111, 110.265556],
        [-7.948034, 110.265274],
        [-7.947828, 110.265357],
        [-7.947703, 110.265411],
        [-7.9477, 110.264059],
        [-7.947727, 110.263923],
        [-7.947758, 110.263842],
        [-7.947852, 110.263524],
        [-7.947877, 110.26336],
        [-7.947885, 110.263202],
        [-7.947854, 110.262875],
        [-7.94779, 110.262713],
        [-7.947727, 110.262619],
        [-7.947225, 110.26273],
        [-7.947174, 110.262751],
        [-7.9471, 110.262799],
        [-7.947026, 110.262854],
        [-7.946668, 110.263107],
        [-7.946505, 110.263225],
        [-7.945947, 110.263618],
        [-7.9457, 110.2637],
        [-7.945265, 110.26384],
        [-7.945242, 110.263871],
        [-7.94523, 110.263903],
        [-7.945234, 110.26411],
        [-7.945214, 110.26413],
        [-7.944854, 110.26431],
        [-7.944339, 110.264479],
        [-7.944301, 110.264478],
        [-7.944271, 110.264467],
        [-7.944113, 110.264375],
        [-7.944066, 110.264366],
        [-7.944022, 110.264377],
        [-7.943756, 110.26461],
        [-7.943724, 110.264667],
        [-7.943642, 110.264872],
        [-7.943628, 110.264906],
        [-7.943585, 110.26494],
        [-7.943214, 110.265035],
        [-7.943196, 110.264858],
        [-7.943128, 110.264668],
        [-7.943064, 110.264534],
        [-7.943014, 110.264489],
        [-7.942983, 110.26447],
        [-7.94296, 110.264463],
        [-7.942907, 110.26446],
        [-7.94273, 110.264519],
        [-7.942662, 110.264545],
        [-7.942493, 110.264604],
        [-7.942451, 110.264614],
        [-7.942311, 110.264604],
        [-7.942244, 110.264586],
        [-7.94224, 110.264581],
        [-7.942238, 110.264573],
        [-7.942227, 110.264443],
        [-7.942212, 110.264314],
        [-7.942211, 110.264255],
        [-7.942216, 110.264243],
        [-7.942234, 110.264217],
        [-7.942321, 110.264164],
        [-7.942334, 110.264152],
        [-7.942346, 110.264134],
        [-7.942356, 110.264113],
        [-7.942359, 110.264086],
        [-7.942349, 110.263988],
        [-7.942306, 110.263621],
        [-7.942285, 110.263576],
        [-7.942241, 110.263555],
        [-7.942116, 110.263553],
        [-7.941754, 110.263639],
        [-7.941571, 110.263809],
        [-7.941472, 110.263877],
        [-7.941391, 110.263915],
        [-7.94124, 110.263985],
        [-7.94098, 110.264109],
        [-7.940907, 110.264256],
        [-7.940831, 110.264398],
        [-7.940779, 110.264465],
      ];

      const polygon = L.polygon(krapikanBounds, {
        color: "#007bff",
        weight: 2,
        opacity: 0.8,
        fillColor: "#007bff",
        fillOpacity: 0.1,
      }).addTo(this.map).bindPopup(`
          <div style="text-align: center; min-width: 200px;">
            <h6><strong>Batas Wilayah Padukuhan Krapakan</strong></h6>
            <p>Koordinat akurat berdasarkan survei lapangan</p>
            <small>30 titik koordinat GPS</small>
          </div>
        `);

      // Tambahkan polygon untuk setiap RT dengan warna berbeda

      // RT 4 - Warna Merah
      const rt4Bounds = [
        [-7.94147, 110.263877],
        [-7.94098, 110.264109],
        [-7.940831, 110.264399],
        [-7.940779, 110.264465],
        [-7.939952, 110.264512],
        [-7.939863, 110.264773],
        [-7.939847, 110.264909],
        [-7.939818, 110.265614],
        [-7.9398, 110.266731],
        [-7.940044, 110.266727],
        [-7.940052, 110.267044],
        [-7.940362, 110.267065],
        [-7.940786, 110.267065],
        [-7.941224, 110.26703],
        [-7.941425, 110.267003],
        [-7.941927, 110.266715],
        [-7.941792, 110.266435],
        [-7.941962, 110.266314],
        [-7.941704, 110.265907],
        [-7.941848, 110.265757],
        [-7.941761, 110.265035],
        [-7.941761, 110.264734],
        [-7.941544, 110.264718],
        [-7.941487, 110.264361],
      ];

      const rt4Polygon = L.polygon(rt4Bounds, {
        color: "#dc3545",
        weight: 2,
        opacity: 0.8,
        fillColor: "#dc3545",
        fillOpacity: 0.15,
      }).addTo(this.map).bindPopup(`
        <div style="text-align: center;">
          <h6><strong>RT 04</strong></h6>
          <p>Kepala RT: Bp. Sutrisno</p>
          <p>Jumlah KK: 45 KK</p>
          <small>Area: Krapakan Selatan</small>
        </div>
      `);

      // RT 3 - Warna Biru
      const rt3Bounds = [
        [-7.941485, 110.264348],
        [-7.941543, 110.264715],
        [-7.941762, 110.26473],
        [-7.941762, 110.265039],
        [-7.941827, 110.265575],
        [-7.941849, 110.265758],
        [-7.941704, 110.265904],
        [-7.941965, 110.266315],
        [-7.941791, 110.266433],
        [-7.941927, 110.266713],
        [-7.942321, 110.266569],
        [-7.942452, 110.266539],
        [-7.942501, 110.266606],
        [-7.942528, 110.266639],
        [-7.942544, 110.26665],
        [-7.94256, 110.26665],
        [-7.942801, 110.266598],
        [-7.942909, 110.266766],
        [-7.942922, 110.266786],
        [-7.942927, 110.266794],
        [-7.942932, 110.266799],
        [-7.942936, 110.266799],
        [-7.942943, 110.2668],
        [-7.943092, 110.266789],
        [-7.943465, 110.266719],
        [-7.943475, 110.266714],
        [-7.943482, 110.26671],
        [-7.943483, 110.266699],
        [-7.943484, 110.266684],
        [-7.943487, 110.266534],
        [-7.943496, 110.266324],
        [-7.943489, 110.266192],
        [-7.943456, 110.266055],
        [-7.943418, 110.266016],
        [-7.943395, 110.266011],
        [-7.943366, 110.26601],
        [-7.943355, 110.265961],
        [-7.944051, 110.26571],
        [-7.943975, 110.265339],
        [-7.9439, 110.264937],
        [-7.943642, 110.264872],
        [-7.943628, 110.264905],
        [-7.943612, 110.264919],
        [-7.943588, 110.26494],
        [-7.943456, 110.264975],
        [-7.943214, 110.265035],
        [-7.943196, 110.264857],
        [-7.943131, 110.264674],
        [-7.943065, 110.264534],
        [-7.943014, 110.264489],
        [-7.942982, 110.26447],
        [-7.94296, 110.264462],
        [-7.942938, 110.264461],
        [-7.942909, 110.264459],
        [-7.942869, 110.264472],
        [-7.942741, 110.264515],
        [-7.942509, 110.2646],
        [-7.942452, 110.264613],
        [-7.942311, 110.264602],
        [-7.94225, 110.264588],
        [-7.942244, 110.264586],
        [-7.94224, 110.264581],
        [-7.942238, 110.264574],
        [-7.942233, 110.264517],
        [-7.942227, 110.264442],
        [-7.942212, 110.264313],
        [-7.942211, 110.264255],
        [-7.942216, 110.264243],
        [-7.942225, 110.26423],
        [-7.942234, 110.264217],
        [-7.942321, 110.264164],
        [-7.942335, 110.264152],
        [-7.942346, 110.264134],
        [-7.942356, 110.264113],
        [-7.942359, 110.264085],
        [-7.942343, 110.263922],
        [-7.942319, 110.263721],
        [-7.942305, 110.26362],
        [-7.942285, 110.263575],
        [-7.942241, 110.263555],
        [-7.942197, 110.263554],
        [-7.942117, 110.263553],
        [-7.94198, 110.263584],
        [-7.941865, 110.263611],
        [-7.941755, 110.263639],
        [-7.941682, 110.2637],
        [-7.941567, 110.263807],
        [-7.94147, 110.263877],
      ];

      const rt3Polygon = L.polygon(rt3Bounds, {
        color: "#007bff",
        weight: 2,
        opacity: 0.8,
        fillColor: "#007bff",
        fillOpacity: 0.15,
      }).addTo(this.map).bindPopup(`
        <div style="text-align: center;">
          <h6><strong>RT 03</strong></h6>
          <p>Kepala RT: Bp. Ahmad Wijaya</p>
          <p>Jumlah KK: 52 KK</p>
          <small>Area: Krapakan Tengah</small>
        </div>
      `);

      // RT 2 - Warna Hijau
      const rt2Bounds = [
        [-7.9439, 110.264937],
        [-7.944046, 110.265713],
        [-7.944832, 110.265465],
        [-7.945306, 110.265307],
        [-7.945765, 110.26517],
        [-7.946065, 110.265118],
        [-7.946137, 110.265292],
        [-7.946367, 110.265249],
        [-7.946567, 110.265834],
        [-7.947024, 110.265665],
        [-7.946744, 110.264958],
        [-7.946674, 110.264585],
        [-7.946607, 110.264402],
        [-7.946569, 110.26436],
        [-7.94651, 110.264336],
        [-7.946425, 110.264343],
        [-7.94614, 110.264389],
        [-7.946097, 110.264373],
        [-7.946061, 110.264304],
        [-7.946034, 110.264184],
        [-7.945931, 110.263626],
        [-7.945632, 110.263722],
        [-7.945265, 110.26384],
        [-7.945242, 110.263871],
        [-7.94523, 110.263903],
        [-7.945234, 110.26411],
        [-7.945214, 110.26413],
        [-7.945111, 110.264185],
        [-7.944855, 110.264309],
        [-7.944335, 110.264479],
        [-7.944302, 110.264479],
        [-7.94427, 110.264466],
        [-7.944116, 110.264376],
        [-7.944068, 110.264366],
        [-7.944022, 110.264376],
        [-7.943871, 110.264509],
        [-7.943757, 110.264608],
        [-7.943724, 110.264665],
        [-7.943642, 110.264872],
      ];

      const rt2Polygon = L.polygon(rt2Bounds, {
        color: "#28a745",
        weight: 2,
        opacity: 0.8,
        fillColor: "#28a745",
        fillOpacity: 0.15,
      }).addTo(this.map).bindPopup(`
        <div style="text-align: center;">
          <h6><strong>RT 02</strong></h6>
          <p>Kepala RT: Bp. Joko Santoso</p>
          <p>Jumlah KK: 38 KK</p>
          <small>Area: Krapakan Utara</small>
        </div>
      `);

      // RT1 - Warna Orange
      const rt1Bounds = [
        [-7.945931, 110.263626],
        [-7.946032, 110.264184],
        [-7.946061, 110.264305],
        [-7.946098, 110.264373],
        [-7.94614, 110.264389],
        [-7.946425, 110.264343],
        [-7.94651, 110.264336],
        [-7.946569, 110.26436],
        [-7.946607, 110.264402],
        [-7.946674, 110.264585],
        [-7.946744, 110.264958],
        [-7.947024, 110.265665],
        [-7.947704, 110.265411],
        [-7.947708, 110.264923],
        [-7.9477, 110.264059],
        [-7.947708, 110.264006],
        [-7.947727, 110.263923],
        [-7.947758, 110.26384],
        [-7.94779, 110.263733],
        [-7.947852, 110.263524],
        [-7.947879, 110.263356],
        [-7.947883, 110.263306],
        [-7.947885, 110.263201],
        [-7.94786, 110.26293],
        [-7.947853, 110.262876],
        [-7.94779, 110.262713],
        [-7.947727, 110.262619],
        [-7.947427, 110.262685],
        [-7.947224, 110.26273],
        [-7.947174, 110.262751],
        [-7.947099, 110.2628],
        [-7.947021, 110.262857],
        [-7.946833, 110.262989],
        [-7.946663, 110.26311],
        [-7.946383, 110.263309],
        [-7.946228, 110.263422],
        [-7.945947, 110.263618],
      ];

      const rt1Polygon = L.polygon(rt1Bounds, {
        color: "#fd7e14",
        weight: 2,
        opacity: 0.8,
        fillColor: "#fd7e14",
        fillOpacity: 0.15,
      }).addTo(this.map).bindPopup(`
        <div style="text-align: center;">
          <h6><strong>RT 01</strong></h6>
          <p>Kepala RT: Bp. Slamet Riyadi</p>
          <p>Jumlah KK: 41 KK</p>
          <small>Area: Krapakan Barat</small>
        </div>
      `);

      // ========== MARKERS FASILITAS DAN RUMAH RT ==========

      // Rumah RT 4
      const rtHouse4Icon = L.divIcon({
        className: "custom-rt-house-marker",
        html: `<div style="
          background: linear-gradient(45deg, #dc3545, #fd7e14);
          color: white;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          border: 3px solid white;
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        ">🏠</div>`,
        iconSize: [35, 35],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17],
      });

      L.marker([-7.947785, 110.262954], { icon: rtHouse4Icon }).addTo(this.map)
        .bindPopup(`
          <div style="text-align: center; min-width: 200px;">
            <h6><strong>🏠 Rumah RT 04</strong></h6>
            <p><strong>Kepala RT:</strong> Bp. Sutrisno</p>
            <p><strong>Alamat:</strong> Krapakan Selatan</p>
            <hr style="margin: 8px 0;">
            <small><strong>Koordinat:</strong> -7.947785, 110.262954</small>
            <div style="margin-top: 10px;">
              <button onclick="window.open('https://www.google.com/maps/place/Rumah+RT+01+Krapakan/@-7.947785,110.262954,18z', '_blank')" 
                      style="background: #4285f4; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                📍 Buka di Google Maps
              </button>
            </div>
          </div>
        `);

      // Rumah RT 3
      const rtHouse3Icon = L.divIcon({
        className: "custom-rt-house-marker",
        html: `<div style="
          background: linear-gradient(45deg, #dc3545, #fd7e14);
          color: white;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          border: 3px solid white;
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        ">🏠</div>`,
        iconSize: [35, 35],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17],
      });

      L.marker([-7.946893, 110.265504], { icon: rtHouse3Icon }).addTo(this.map)
        .bindPopup(`
          <div style="text-align: center; min-width: 200px;">
            <h6><strong>🏠 Rumah RT 03</strong></h6>
            <p><strong>Kepala RT:</strong> Bp. Ahmad Wijaya</p>
            <p><strong>Alamat:</strong> Krapakan Tengah</p>
            <hr style="margin: 8px 0;">
            <small><strong>Koordinat:</strong> -7.946893, 110.265504</small>
            <div style="margin-top: 10px;">
              <button onclick="window.open('https://www.google.com/maps/place/Rumah+RT+02+Krapakan/-7.946893,110.265504,18z', '_blank')" 
                      style="background: #4285f4; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                📍 Buka di Google Maps
              </button>
            </div>
          </div>
        `);

      // Rumah RT 2
      const rtHouse2Icon = L.divIcon({
        className: "custom-rt-house-marker",
        html: `<div style="
          background-color: #28a745;
          color: white;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          border: 3px solid white;
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        ">🏠</div>`,
        iconSize: [35, 35],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17],
      });

      L.marker([-7.943248, 110.266145], { icon: rtHouse2Icon }).addTo(this.map)
        .bindPopup(`
          <div style="text-align: center; min-width: 200px;">
            <h6><strong>🏠 Rumah RT 02</strong></h6>
            <p><strong>Kepala RT:</strong> Bp. Joko Santoso</p>
            <p><strong>Alamat:</strong> Krapakan Utara</p>
            <hr style="margin: 8px 0;">
            <small><strong>Koordinat:</strong> -7.943248, 110.266145</small>
            <div style="margin-top: 10px;">
              <button onclick="window.open('https://www.google.com/maps/place/Rumah+RT+03+Krapakan/@-7.943248,110.266145,18z', '_blank')" 
                      style="background: #4285f4; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                📍 Buka di Google Maps
              </button>
            </div>
          </div>
        `);

      // Rumah RT 1
      const rtHouse1Icon = L.divIcon({
        className: "custom-rt-house-marker",
        html: `<div style="
          background-color: #fd7e14;
          color: white;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          border: 3px solid white;
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        ">🏠</div>`,
        iconSize: [35, 35],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17],
      });

      L.marker([-7.94148, 110.266847], { icon: rtHouse1Icon }).addTo(this.map)
        .bindPopup(`
          <div style="text-align: center; min-width: 200px;">
            <h6><strong>🏠 Rumah RT 01</strong></h6>
            <p><strong>Kepala RT:</strong> Bp. Slamet Riyadi</p>
            <p><strong>Alamat:</strong> Krapakan Barat</p>
            <hr style="margin: 8px 0;">
            <small><strong>Koordinat:</strong> -7.941480, 110.266847</small>
            <div style="margin-top: 10px;">
              <button onclick="window.open('https://www.google.com/maps/place/Rumah+RT+04+Krapakan/@-7.94148,110.266847,18z', '_blank')" 
                      style="background: #4285f4; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                📍 Buka di Google Maps
              </button>
            </div>
          </div>
        `);

      // Rumah Kepala Dukuh
      const kepalaDukuhIcon = L.divIcon({
        className: "custom-kepala-dukuh-marker",
        html: `<div style="
          background: linear-gradient(45deg, #ffd700, #ffb347);
          color: #333;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          border: 3px solid white;
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        ">🏛️</div>`,
        iconSize: [35, 35],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17],
      });

      const kepalaDukuhMarker = L.marker(
        [-7.941471962023931, 110.26470269050635],
        { icon: kepalaDukuhIcon }
      ).addTo(this.map).bindPopup(`
          <div style="text-align: center; min-width: 220px;">
            <h6><strong>🏛️ Rumah Kepala Dukuh</strong></h6>
            <p><strong>Kepala Dukuh:</strong> Bp. [Nama Kepala Dukuh]</p>
            <p><strong>Alamat:</strong> Padukuhan Krapakan</p>
            <p><strong>Status:</strong> Kantor Dukuh</p>
            <hr style="margin: 8px 0;">
            <small><strong>Koordinat:</strong> -7.941472, 110.264703</small>
            <div style="margin-top: 10px;">
              <button onclick="window.open('https://www.google.com/maps/place/Rumah+Kepala+Dukuh+Krapakan/@-7.941471962023931,110.26470269050635,18z', '_blank')" 
                      style="background: #4285f4; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                📍 Buka di Google Maps
              </button>
            </div>
          </div>
        `);

      // Masjid Al Ridlo
      const mosqueIcon1 = L.divIcon({
        className: "custom-mosque-marker",
        html: `<div style="
          background-color: #17a2b8;
          color: white;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          border: 3px solid white;
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        ">🕌</div>`,
        iconSize: [35, 35],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17],
      });

      L.marker([-7.942475155796525, 110.2662308981497], {
        icon: mosqueIcon1,
      }).addTo(this.map).bindPopup(`
          <div style="text-align: center; min-width: 220px;">
            <h6><strong>🕌 Masjid Al Ridlo</strong></h6>
            <p><strong>Jenis:</strong> Tempat Ibadah</p>
            <p><strong>Status:</strong> Aktif</p>
            <p><strong>Kapasitas:</strong> ±200 Jamaah</p>
            <hr style="margin: 8px 0;">
            <small><strong>Koordinat:</strong> -7.942475, 110.266231</small>
            <div style="margin-top: 10px;">
              <button onclick="window.open('https://www.google.com/maps/place/Masjid+Al+Ridlo+Krapakan/@-7.942475155796525,110.2662308981497,18z', '_blank')" 
                      style="background: #4285f4; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                📍 Buka di Google Maps
              </button>
            </div>
          </div>
        `);

      // Masjid Nurul Hadi
      const mosqueIcon2 = L.divIcon({
        className: "custom-mosque-marker",
        html: `<div style="
          background-color: #17a2b8;
          color: white;
          border-radius: 50%;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          border: 3px solid white;
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        ">🕌</div>`,
        iconSize: [35, 35],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17],
      });

      L.marker([-7.947318726364538, 110.26463085767152], {
        icon: mosqueIcon2,
      }).addTo(this.map).bindPopup(`
          <div style="text-align: center; min-width: 220px;">
            <h6><strong>🕌 Masjid Nurul Hadi</strong></h6>
            <p><strong>Jenis:</strong> Tempat Ibadah</p>
            <p><strong>Status:</strong> Aktif</p>
            <p><strong>Kapasitas:</strong> ±150 Jamaah</p>
            <hr style="margin: 8px 0;">
            <small><strong>Koordinat:</strong> -7.947319, 110.264631</small>
            <div style="margin-top: 10px;">
              <button onclick="window.open('https://www.google.com/maps/place/Masjid+Nurul+Hadi+Krapakan/@-7.947318726364538,110.26463085767152,18z', '_blank')" 
                      style="background: #4285f4; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                📍 Buka di Google Maps
              </button>
            </div>
          </div>
        `);

      // Lapangan Voli Krapakan
      const sportIcon1 = L.divIcon({
        className: "custom-sport-marker",
        html: `<div style="
          background-color: #6f42c1;
          color: white;
          border-radius: 8px;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          border: 3px solid white;
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        ">🏐</div>`,
        iconSize: [35, 35],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17],
      });

      L.marker([-7.9467330903341615, 110.26460915582122], {
        icon: sportIcon1,
      }).addTo(this.map).bindPopup(`
          <div style="text-align: center; min-width: 220px;">
            <h6><strong>🏐 Lapangan Voli Krapakan</strong></h6>
            <p><strong>Jenis:</strong> Olahraga Voli</p>
            <p><strong>Status:</strong> Umum</p>
            <p><strong>Kondisi:</strong> Baik</p>
            <hr style="margin: 8px 0;">
            <small><strong>Koordinat:</strong> -7.946733, 110.264609</small>
            <div style="margin-top: 10px;">
              <button onclick="window.open('https://www.google.com/maps/place/Lapangan+Voli+Krapakan/@-7.9467330903341615,110.26460915582122,18z', '_blank')" 
                      style="background: #4285f4; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                📍 Buka di Google Maps
              </button>
            </div>
          </div>
        `);

      // Lapangan Voli Dampulan
      const sportIcon2 = L.divIcon({
        className: "custom-sport-marker",
        html: `<div style="
          background-color: #6f42c1;
          color: white;
          border-radius: 8px;
          width: 35px;
          height: 35px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 16px;
          border: 3px solid white;
          box-shadow: 0 3px 8px rgba(0,0,0,0.4);
        ">🏐</div>`,
        iconSize: [35, 35],
        iconAnchor: [17, 17],
        popupAnchor: [0, -17],
      });

      L.marker([-7.940409366274093, 110.26683772883575], {
        icon: sportIcon2,
      }).addTo(this.map).bindPopup(`
          <div style="text-align: center; min-width: 220px;">
            <h6><strong>🏐 Lapangan Voli Dampulan</strong></h6>
            <p><strong>Jenis:</strong> Olahraga Voli</p>
            <p><strong>Status:</strong> Umum</p>
            <p><strong>Kondisi:</strong> Baik</p>
            <hr style="margin: 8px 0;">
            <small><strong>Koordinat:</strong> -7.940409, 110.266838</small>
            <div style="margin-top: 10px;">
              <button onclick="window.open('https://www.google.com/maps/place/Lapangan+Voli+Dampulan+Krapakan/@-7.940409366274093,110.26683772883575,18z', '_blank')" 
                      style="background: #4285f4; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; font-size: 12px;">
                📍 Buka di Google Maps
              </button>
            </div>
          </div>
        `);

      // Invalidate size untuk memastikan peta render dengan benar
      setTimeout(() => {
        this.map.invalidateSize();
      }, 100);
    },
    showRTDetail() {
      const modal = new Modal(document.getElementById("rtModal"));
      modal.show();
    },
    openGoogleMaps() {
      const lat = -7.943556;
      const lng = 110.26489;
      const url = `https://www.google.com/maps/@${lat},${lng},15z`;
      window.open(url, "_blank");
    },
    openGoogleMapsAtLocation(lat, lng, name = "") {
      const url = `https://www.google.com/maps/place/${name}/@${lat},${lng},18z`;
      window.open(url, "_blank");
    },
    downloadMap() {
      // Simulasi download peta
      alert("Fitur download peta akan segera tersedia!");
    },
  },
};
</script>

<style scoped>
.sidebar-sticky {
  position: sticky;
  top: 20px;
}

.map-container {
  border: 2px solid #e9ecef;
  border-radius: 12px;
  overflow: hidden;
  background: #f8f9fa;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

#leaflet-map {
  border-radius: 8px;
  z-index: 1;
}

/* Custom styling untuk Leaflet popups */
:deep(.leaflet-popup-content-wrapper) {
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

:deep(.leaflet-popup-content) {
  margin: 12px 16px;
  line-height: 1.4;
}

:deep(.leaflet-popup-tip) {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* Custom RT marker styling */
.custom-rt-marker,
.custom-rt-marker-detail {
  background: transparent !important;
  border: none !important;
}

/* Modal map container */
#leaflet-modal-map {
  border-radius: 8px;
  border: 2px solid #dee2e6;
}

.rt-info-card {
  background: #f8f9fa;
  border-radius: 12px;
  padding: 1rem;
  border-left: 4px solid var(--success-color);
  transition: all 0.3s ease;
}

.rt-info-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.rt-header {
  display: flex;
  align-items: center;
  margin-bottom: 0.75rem;
}

.rt-number {
  width: 40px;
  height: 40px;
  background: var(--success-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 600;
  font-size: 0.8rem;
  margin-right: 0.75rem;
  flex-shrink: 0;
}

.rt-details {
  flex: 1;
}

.rt-name {
  font-weight: 600;
  color: #212529;
  font-size: 0.95rem;
  line-height: 1;
}

.rt-area {
  font-size: 0.85rem;
  color: #6c757d;
  margin-top: 2px;
}

.rt-stats {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.stat-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.85rem;
}

.stat-label {
  color: #6c757d;
}

.stat-value {
  font-weight: 600;
  color: #212529;
}

.admin-info-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.admin-info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 3px solid var(--primary-color);
}

.info-label {
  font-weight: 500;
  color: #6c757d;
  font-size: 0.9rem;
}

.info-value {
  font-weight: 600;
  color: #212529;
  font-size: 0.9rem;
}

.border-info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1rem;
}

.border-item {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  text-align: center;
  border-left: 3px solid var(--activity-color);
}

.border-direction {
  font-weight: 600;
  color: var(--activity-color);
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.border-detail {
  font-size: 0.85rem;
  color: #212529;
}

.stats-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.stat-item-sidebar {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.stat-icon {
  width: 35px;
  height: 35px;
  background: var(--primary-color);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  margin-right: 0.75rem;
  font-size: 0.9rem;
}

.stat-details {
  flex: 1;
}

.stat-number {
  font-weight: 700;
  color: #212529;
  font-size: 1.1rem;
  line-height: 1;
}

.stat-label {
  font-size: 0.8rem;
  color: #6c757d;
  margin-top: 2px;
}

.coordinate-info {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.coordinate-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0.75rem;
  background: #f8f9fa;
  border-radius: 6px;
  border-left: 2px solid var(--success-color);
}

.coord-label {
  font-weight: 500;
  color: #6c757d;
  font-size: 0.85rem;
}

.coord-value {
  font-weight: 600;
  color: #212529;
  font-size: 0.85rem;
  font-family: "Courier New", monospace;
}

@media (max-width: 991.98px) {
  .sidebar-sticky {
    position: static;
    margin-top: 2rem;
  }

  .border-info-grid {
    grid-template-columns: 1fr;
  }
}

/* Styling untuk legenda RT */
.rt-legend {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
  border-radius: 6px;
  background: rgba(0, 123, 255, 0.05);
  transition: all 0.3s ease;
}

.legend-item:hover {
  background: rgba(0, 123, 255, 0.1);
  transform: translateX(2px);
}

.legend-color {
  width: 20px;
  height: 20px;
  border-radius: 4px;
  border: 2px solid white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  flex-shrink: 0;
}

.legend-info {
  flex: 1;
}

.legend-label {
  font-weight: 600;
  color: #212529;
  font-size: 0.9rem;
  margin-bottom: 2px;
}

.legend-detail {
  font-size: 0.8rem;
  color: #6c757d;
  line-height: 1.2;
}

/* Styling untuk legenda fasilitas */
.facilities-legend {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 10px;
}

.facility-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  border-radius: 5px;
  background: rgba(108, 117, 125, 0.05);
  transition: all 0.2s ease;
}

.facility-item:hover {
  background: rgba(108, 117, 125, 0.1);
}

.facility-icon {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  color: white;
  font-weight: bold;
  flex-shrink: 0;
}

.facility-icon.rt-house {
  background: linear-gradient(45deg, #dc3545, #fd7e14);
  border: 2px solid white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.facility-icon.kepala-dukuh {
  background: linear-gradient(45deg, #ffd700, #ffb347);
  border: 2px solid white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
  color: #333;
}

.facility-icon.mosque {
  background: #17a2b8;
  border: 2px solid white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.facility-icon.sports {
  background: #6f42c1;
  border: 2px solid white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

.facility-icon::before {
  font-family: "Font Awesome 5 Free";
  font-weight: 900;
}

.facility-icon.rt-house::before {
  content: "🏠";
  font-family: initial;
}

.facility-icon.kepala-dukuh::before {
  content: "🏛️";
  font-family: initial;
}

.facility-icon.mosque::before {
  content: "🕌";
  font-family: initial;
}

.facility-icon.sports::before {
  content: "🏐";
  font-family: initial;
}

.facility-label {
  font-size: 0.85rem;
  color: #495057;
  font-weight: 500;
}
</style>

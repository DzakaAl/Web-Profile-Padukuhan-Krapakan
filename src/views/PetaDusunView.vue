<template>
  <div>
    <!-- Page Header -->
    <section class="relative overflow-hidden bg-emerald-950 pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div
        class="pointer-events-none absolute -right-16 -top-16 h-72 w-72 animate-float rounded-full bg-white/5 blur-2xl"
        aria-hidden="true"
      />
      <div
        class="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
        aria-hidden="true"
      />
      <div v-reveal class="container relative text-center">
        <h1 class="mx-auto max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Peta Dusun
        </h1>
        <p class="mx-auto mt-5 max-w-xl leading-relaxed text-white/80">
          Peta wilayah dan informasi administrasi Padukuhan Krapakan dengan
          pembagian RT dan batas wilayah.
        </p>
      </div>
    </section>

    <div class="container relative py-16">
      <div class="pointer-events-none absolute inset-0 bg-dots" aria-hidden="true" />

      <!-- Loading State -->
      <div v-if="loading" class="relative flex flex-col items-center gap-4 py-24 text-slate-400">
        <span class="h-12 w-12 animate-spin rounded-full border-4 border-emerald-200 border-t-emerald-950" />
        <p class="text-sm font-semibold">Memuat data...</p>
      </div>

      <!-- Error State -->
      <div v-else-if="error" class="relative rounded-3xl border-l-4 border-red-400 bg-red-50 p-6 text-red-600 shadow-premium">
        {{ error }}
      </div>

      <!-- Peta Dusun Content -->
      <div v-else class="relative grid gap-8 lg:grid-cols-3">
        <!-- Main Content -->
        <div class="space-y-8 lg:col-span-2">
          <!-- Peta Wilayah Utama -->
          <article v-reveal class="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-premium">
            <div class="flex flex-col items-start gap-3 px-5 pb-5 pt-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pt-8">
              <div class="flex items-center gap-4">
                <span class="icon-disc">
                  <BaseIcon name="map-pin" :size="19" :stroke-width="1.6" class="text-emerald-950" />
                </span>
                <h4 class="text-lg font-extrabold text-slate-900">Peta Wilayah Padukuhan Krapakan</h4>
              </div>
              <p class="hidden text-xs text-slate-400 sm:block">Geser &amp; scroll untuk menjelajah</p>
            </div>
            <div class="border-t border-slate-100 p-3 sm:p-4">
              <div
                id="leaflet-map"
                class="h-[340px] w-full overflow-hidden rounded-2xl ring-1 ring-slate-200/70 sm:h-[480px]"
              />
            </div>
          </article>

          <!-- Batas Wilayah -->
          <article v-reveal="{ delay: 0.1 }" class="rounded-3xl border border-slate-100 bg-white p-6 shadow-premium sm:p-8">
            <div class="flex items-center gap-4">
              <span class="icon-disc">
                <BaseIcon name="expand-arrows-alt" :size="19" :stroke-width="1.6" class="text-emerald-950" />
              </span>
              <h4 class="text-lg font-extrabold text-slate-900">Batas Wilayah</h4>
            </div>
            <p class="mt-4 text-sm leading-relaxed text-slate-500">
              Informasi batas-batas wilayah Padukuhan Krapakan dengan dusun dan
              kelurahan sekitar.
            </p>
            <dl class="mt-6 grid gap-4 sm:grid-cols-2">
              <div
                v-for="border in borderTiles"
                :key="border.direction"
                class="rounded-2xl bg-slate-50/60 px-5 py-4"
              >
                <dt class="text-[11px] font-bold uppercase tracking-widest text-slate-400">{{ border.direction }}</dt>
                <dd class="mt-1 text-sm font-extrabold text-slate-700">{{ border.detail }}</dd>
              </div>
            </dl>
          </article>
        </div>

        <!-- Sidebar -->
        <aside class="lg:sticky lg:top-24 lg:self-start">
          <div class="space-y-8">
            <!-- Legenda -->
            <article v-reveal="{ delay: 0.1 }" class="rounded-3xl border border-slate-100 bg-white p-6 shadow-premium sm:p-7">
              <div class="flex items-center gap-4">
                <span class="icon-disc">
                  <BaseIcon name="tags" :size="18" :stroke-width="1.6" class="text-emerald-950" />
                </span>
                <h5 class="text-base font-extrabold text-slate-900">Legenda</h5>
              </div>
              <ul class="mt-5 space-y-3">
                <li v-for="item in legendItems" :key="item.label" class="flex items-center gap-3.5 rounded-2xl bg-slate-50/70 px-4 py-3">
                  <span class="h-3.5 w-3.5 shrink-0 rounded-full ring-2 ring-white" :style="{ backgroundColor: item.color, boxShadow: '0 0 0 1px rgba(15,23,42,.08)' }" />
                  <div>
                    <p class="text-sm font-extrabold text-slate-700">{{ item.label }}</p>
                    <p class="text-xs text-slate-400">{{ item.detail }}</p>
                  </div>
                </li>
              </ul>

              <div class="mt-6 border-t border-slate-100 pt-5">
                <h6 class="text-xs font-bold uppercase tracking-widest text-slate-400">Fasilitas Dusun</h6>
                <ul class="mt-3 space-y-2.5">
                  <li v-for="facility in facilityItems" :key="facility.label" class="flex items-center gap-3">
                    <span
                      class="h-3.5 w-3.5 shrink-0 rounded-full ring-2 ring-white"
                      :style="{ backgroundColor: facility.color, boxShadow: '0 2px 5px rgba(15,23,42,.25)' }"
                    />
                    <span class="text-xs font-semibold text-slate-500">{{ facility.label }}</span>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </aside>
      </div>
    </div>

    <!-- Modal RT Detail -->
    <AppModal :open="rtModalOpen" max-width="2xl" title="Detail Wilayah RT" @close="rtModalOpen = false">
      <div>
        <div class="bg-emerald-950 px-5 py-6 sm:px-8 sm:py-7">
          <h5 class="text-lg font-extrabold text-white">Detail Wilayah RT</h5>
          <p class="mt-1.5 text-sm text-emerald-100/80">
            Data ketua RT dan karakteristik wilayah setiap RT.
          </p>
        </div>
        <div class="max-h-[60vh] overflow-y-auto p-5 sm:p-8">
          <div class="grid gap-5 md:grid-cols-2">
            <div
              v-for="rt in rtDetails"
              :key="rt.rt"
              class="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-premium"
            >
              <div class="flex items-center gap-3 px-5 py-4" :style="{ backgroundColor: rt.soft }">
                <span class="h-3 w-3 rounded-full" :style="{ backgroundColor: rt.color }" />
                <h6 class="text-sm font-extrabold" :style="{ color: rt.color }">{{ rt.rt }}</h6>
              </div>
              <dl class="space-y-2 px-5 py-4 text-sm">
                <div class="flex justify-between gap-4">
                  <dt class="text-slate-400">Ketua RT</dt>
                  <dd class="font-bold text-slate-700">{{ rt.ketua }}</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-slate-400">Jumlah KK</dt>
                  <dd class="font-bold text-slate-700">{{ rt.kk }} KK</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="text-slate-400">Area</dt>
                  <dd class="font-bold text-slate-700">{{ rt.area }}</dd>
                </div>
                <div class="flex justify-between gap-4">
                  <dt class="shrink-0 text-slate-400">Karakteristik</dt>
                  <dd class="text-right font-bold text-slate-700">{{ rt.karakteristik }}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
        <div class="flex justify-end border-t border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-8 sm:py-5">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-full border-2 border-slate-200 px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-600"
            @click="rtModalOpen = false"
          >
            <BaseIcon name="times" :size="13" /> Tutup
          </button>
        </div>
      </div>
    </AppModal>
  </div>
</template>


<script>
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import AppModal from "../components/AppModal.vue";
import BaseIcon from "../components/BaseIcon.vue";
import { ICONS } from "../utils/icons";
import {
  borderTiles,
  legendItems,
  facilityItems,
  rtDetails,
  villageBoundary,
  rtPolygons,
  mapMarkers,
} from "../data/peta";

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
  components: { AppModal, BaseIcon },
  data() {
    return {
      loading: false,
      error: null,
      map: null,
      rtModalOpen: false,
      borderTiles,
      legendItems,
      facilityItems,
      rtDetails,
    };
  },
  mounted() {
    this.initMap();
  },
  beforeUnmount() {
    this._destroyed = true;
    if (this.map) {
      this.map.remove();
      this.map = null;
    }
  },
  methods: {
    initMap() {
      // Koordinat pusat Padukuhan Krapakan (berdasarkan polygon aktual)
      const centerLat = -7.943556;
      const centerLng = 110.26489;

      // Inisialisasi peta — interaksi penuh seperti Google Maps
      this.map = L.map("leaflet-map", {
        zoomControl: false, // diganti kontrol kustom di kanan-bawah
        scrollWheelZoom: true,
        doubleClickZoom: true,
        touchZoom: true,
        boxZoom: false,
        keyboard: true,
        dragging: true,
      }).setView([centerLat, centerLng], 16);

      // Basemap "Peta" (CartoDB Voyager)
      const baseMap = L.tileLayer(
        "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
        {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>',
          subdomains: "abcd",
          maxZoom: 19,
        }
      );
      baseMap.addTo(this.map);

      // Basemap "Satelit" (Esri World Imagery)
      const baseSat = L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        {
          attribution: "Tiles &copy; Esri",
          maxZoom: 19,
        }
      );

      // Toggle Peta/Satelit ala Google Maps
      const layersControl = L.control
        .layers({ Peta: baseMap, Satelit: baseSat }, null, {
          position: "topright",
          collapsed: false,
        })
        .addTo(this.map);
      this._layersControl = layersControl;

      // Kontrol zoom kanan-bawah + skala km kiri-bawah
      L.control.zoom({ position: "bottomright" }).addTo(this.map);
      L.control.scale({ position: "bottomleft", imperial: false }).addTo(this.map);

      // Polygon batas wilayah dusun (sumber: data/peta.js)
      L.polygon(villageBoundary, {
        color: "#022c22",
        weight: 2,
        opacity: 0.75,
        dashArray: "7 8",
        fillColor: "#022c22",
        fillOpacity: 0.04,
      })
        .addTo(this.map)
        .bindPopup(`
          <div style="text-align: center; min-width: 200px;">
            <h6><strong>Batas Wilayah Padukuhan Krapakan</strong></h6>
            <p>Koordinat akurat berdasarkan survei lapangan</p>
            <small>30 titik koordinat GPS</small>
          </div>
        `);

      // Polygon tiap RT (sumber: data/peta.js, info popup dari data rtDetails)
      rtPolygons.forEach((poly) => {
        const detail = rtDetails.find((r) => r.rt === poly.id);
        L.polygon(poly.bounds, {
          color: poly.color,
          weight: 2.5,
          opacity: 0.9,
          fillColor: poly.color,
          fillOpacity: 0.18,
        })
          .addTo(this.map)
          .bindPopup(`
            <div style="text-align: center;">
              <h6><strong>${poly.id}</strong></h6>
              <p>Kepala RT: ${detail.ketua}</p>
              <p>Jumlah KK: ${detail.kk} KK</p>
              <small>Area: ${detail.area}</small>
            </div>
          `);
      });

      // ========== MARKERS FASILITAS DAN RUMAH RT ==========

      // Pembuat ikon pin tetes dengan glyph SVG dari registry bersama
      const makePinIcon = ({ glyph, color, pulse = false }) =>
        L.divIcon({
          className: "custom-pin",
          html: `
            <div class="pin${pulse ? " pin-pulse" : ""}" style="--pin-color:${color}">
              <span class="pin-body"></span>
              <span class="pin-glyph">
                <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ICONS[glyph]}</svg>
              </span>
            </div>`,
          iconSize: [34, 46],
          iconAnchor: [17, 44],
          popupAnchor: [0, -42],
        });

      const gmapsButton = (url) =>
        `<button onclick="window.open('${url}', '_blank')" style="margin-top:10px;background:#022c22;color:#ffffff;border:none;padding:8px 16px;border-radius:9999px;font-family:inherit;font-weight:700;font-size:11px;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;">Buka di Google Maps</button>`;

      const popupHtml = ({ title, rows, coordText, url }) => `
        <div style="min-width:205px;text-align:left;">
          <h6 style="margin:0 0 7px;font-size:14px;font-weight:800;color:#0f172a;">${title}</h6>
          ${rows
            .map(
              ([k, v]) =>
                `<p style="margin:2px 0;font-size:12.5px;color:#475569;"><strong style="color:#334155;">${k}:</strong> ${v}</p>`
            )
            .join("")}
          <small style="display:block;margin-top:8px;padding-top:7px;border-top:1px solid #f1f5f9;color:#94a3b8;font-size:11px;">${coordText}</small>
          ${gmapsButton(url)}
        </div>`;

      // Rumah RT (emerald-950)
      // Marker rumah RT & fasilitas (sumber: data/peta.js)
      mapMarkers.forEach((m) => {
        L.marker(m.coords, {
          icon: makePinIcon({ glyph: m.glyph, color: m.color, pulse: m.pulse }),
        })
          .addTo(this.map)
          .bindPopup(popupHtml(m));
      });

      // Invalidate size untuk memastikan peta render dengan benar
      setTimeout(() => {
        if (this.map && !this._destroyed) {
          this.map.invalidateSize();
        }
      }, 100);
    },
    showRTDetail() {
      this.rtModalOpen = true;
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
#leaflet-map {
  overflow: hidden;
}

/* Samakan tipografi Leaflet dengan Plus Jakarta Sans */
:deep(.leaflet-container) {
  font-family: inherit;
  background: #f8fafc;
  overflow: hidden;
}

:deep(.leaflet-popup) {
  max-width: 265px;
}

:deep(.leaflet-popup-content-wrapper) {
  border-radius: 16px;
  box-shadow: 0 20px 40px -15px rgba(6, 78, 59, 0.28);
}

:deep(.leaflet-popup-content) {
  margin: 15px 19px;
  font-family: inherit;
  line-height: 1.55;
}

:deep(.leaflet-popup-tip) {
  box-shadow: none;
}

:deep(.leaflet-control-attribution) {
  font-size: 9px;
  background: rgba(255, 255, 255, 0.78);
  border-radius: 8px 0 0 0;
}

:deep(.leaflet-control-attribution a) {
  color: #022c22;
}

/* ===== Kontrol ala Google Maps ===== */
:deep(.leaflet-bar) {
  border: none;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.16);
}

:deep(.leaflet-bar a),
:deep(.leaflet-bar a:hover) {
  width: 34px;
  height: 34px;
  line-height: 34px;
  background: #ffffff;
  color: #022c22;
  font-size: 17px;
  font-weight: 700;
  border-bottom: 1px solid #f1f5f9;
}

:deep(.leaflet-bar a:last-child) {
  border-bottom: none;
}

:deep(.leaflet-bar a:hover) {
  background: #f8fafc;
}

/* Switcher Peta / Satelit — pill horizontal */
:deep(.leaflet-control-layers) {
  border: none;
  border-radius: 9999px;
  background: #ffffff;
  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.16);
  padding: 3px;
}

:deep(.leaflet-control-layers-list) {
  display: block;
}

:deep(.leaflet-control-layers-base) {
  display: flex;
  gap: 2px;
}

:deep(.leaflet-control-layers-separator) {
  display: none;
}

:deep(.leaflet-control-layers label) {
  margin: 0;
  padding: 7px 16px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
  color: #64748b;
  border-radius: 9999px;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

:deep(.leaflet-control-layers input) {
  display: none;
}

:deep(.leaflet-control-layers label:has(input:checked)) {
  background: #022c22;
  color: #ffffff;
}

/* Skala km */
:deep(.leaflet-control-scale-line) {
  border: 1px solid rgba(15, 23, 42, 0.25);
  border-top: none;
  background: rgba(255, 255, 255, 0.78);
  color: #334155;
  font-size: 10px;
  font-family: inherit;
  border-radius: 0 0 8px 8px;
  padding: 1px 7px;
}

/* ===== Marker pin premium ===== */
:deep(.custom-pin) {
  background: transparent;
  border: none;
}

:deep(.pin) {
  position: relative;
  width: 34px;
  height: 46px;
  filter: drop-shadow(0 7px 10px rgba(15, 23, 42, 0.35));
  transition: transform 0.2s ease;
}

:deep(.custom-pin:hover .pin) {
  transform: scale(1.12);
}

:deep(.pin-body) {
  position: absolute;
  top: 3px;
  left: 2px;
  width: 30px;
  height: 30px;
  background: var(--pin-color);
  border: 2.5px solid #ffffff;
  border-radius: 50% 50% 50% 0;
  transform: rotate(-45deg);
}

:deep(.pin-glyph) {
  position: absolute;
  left: 50%;
  top: 18px;
  transform: translate(-50%, -50%);
  line-height: 0;
}

:deep(.pin-glyph svg) {
  width: 15px;
  height: 15px;
  display: block;
}

/* Denyut halus khusus marker Kepala Dukuh */
:deep(.pin-pulse::after) {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -4px;
  width: 26px;
  height: 10px;
  transform: translateX(-50%);
  border-radius: 50%;
  background: var(--pin-color);
  opacity: 0.45;
  animation: pinPulse 1.8s ease-out infinite;
}

@keyframes pinPulse {
  0% {
    transform: translateX(-50%) scale(0.6);
    opacity: 0.5;
  }
  70% {
    transform: translateX(-50%) scale(1.7);
    opacity: 0;
  }
  100% {
    transform: translateX(-50%) scale(1.7);
    opacity: 0;
  }
}
</style>

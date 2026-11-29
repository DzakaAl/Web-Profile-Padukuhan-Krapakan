import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import ProfileView from "../views/ProfileView.vue";
import PetaDusunView from "../views/PetaDusunView.vue";
import FasilitasView from "../views/FasilitasView.vue";
import KegiatanView from "../views/KegiatanView.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomeView,
    meta: {
      title: "Padukuhan Krapakan | Caturharjo, Pandak, Bantul",
      description:
        "Informasi resmi Padukuhan Krapakan: profil, kegiatan warga, fasilitas, dan peta wilayah.",
    },
  },
  {
    path: "/profile",
    name: "Profile",
    component: ProfileView,
    meta: {
      title: "Profil Padukuhan Krapakan",
      description:
        "Sejarah, demografi, dan informasi masyarakat Padukuhan Krapakan, Caturharjo, Pandak, Bantul.",
    },
  },
  {
    path: "/peta-dusun",
    name: "PetaDusun",
    component: PetaDusunView,
    meta: {
      title: "Peta Dusun Krapakan",
      description:
        "Peta wilayah Padukuhan Krapakan, batas dusun, pembagian RT, dan lokasi fasilitas warga.",
    },
  },
  {
    path: "/fasilitas",
    name: "TempatdanLayanan",
    component: FasilitasView,
    meta: {
      title: "Fasilitas dan Layanan Krapakan",
      description:
        "Informasi fasilitas umum dan layanan masyarakat di Padukuhan Krapakan.",
    },
  },
  {
    path: "/kegiatan",
    name: "Kegiatan",
    component: KegiatanView,
    meta: {
      title: "Kegiatan Warga Krapakan",
      description:
        "Jadwal dan informasi kegiatan masyarakat Padukuhan Krapakan, Caturharjo, Pandak.",
    },
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

router.afterEach((to) => {
  const title = to.meta.title || "Padukuhan Krapakan";
  const description =
    to.meta.description ||
    "Informasi Padukuhan Krapakan, Caturharjo, Pandak, Bantul.";

  document.title = title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", description);
  document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
  document
    .querySelector('meta[property="og:description"]')
    ?.setAttribute("content", description);
  document
    .querySelector('meta[property="og:url"]')
    ?.setAttribute("content", new URL(to.path, window.location.origin).href);
  document
    .querySelector('link[rel="canonical"]')
    ?.setAttribute("href", new URL(to.path, window.location.origin).href);
});

export default router;

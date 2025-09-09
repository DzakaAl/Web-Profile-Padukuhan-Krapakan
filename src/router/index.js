import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import ProfileView from "../views/ProfileView.vue";
import PetaDusunView from "../views/PetaDusunView.vue";
import FasilitasView from "../views/FasilitasView.vue";
import KegiatanView from "../views/KegiatanView.vue";
import KontakView from "../views/KontakView.vue";

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomeView,
  },
  {
    path: "/profile",
    name: "Profile",
    component: ProfileView,
  },
  {
    path: "/peta-dusun",
    name: "PetaDusun",
    component: PetaDusunView,
  },
  {
    path: "/fasilitas",
    name: "TempatdanLayanan",
    component: FasilitasView,
  },
  {
    path: "/kegiatan",
    name: "Kegiatan",
    component: KegiatanView,
  },
  {
    path: "/kontak",
    name: "Kontak",
    component: KontakView,
  },
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

export default router;

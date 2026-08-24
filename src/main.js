import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./plugins/gsap";
import { reveal, revealStagger } from "./directives/reveal";
import "./assets/main.css";

const app = createApp(App);

app.use(router);
app.directive("reveal", reveal);
app.directive("reveal-stagger", revealStagger);

app.mount("#app");

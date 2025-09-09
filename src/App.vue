<template>
  <div id="app">
    <NavbarComponent />
    <router-view />
    <FooterComponent />
  </div>
</template>

<script>
import NavbarComponent from "./components/NavbarComponent.vue";
import FooterComponent from "./components/FooterComponent.vue";

export default {
  name: "App",
  components: {
    NavbarComponent,
    FooterComponent,
  },
};
</script>

<style>
#app {
  font-family: "Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg-primary);
}

body {
  margin: 0;
  padding: 0;
}

.main-content {
  flex: 1;
  background: var(--bg-card);
  margin: 20px;
  border-radius: 20px;
  box-shadow: var(--shadow-lg);
  overflow: hidden;
  border: 1px solid var(--border-color);
}

/* Modern Card Styles */
.card {
  border: none;
  border-radius: 15px;
  box-shadow: var(--shadow-md);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  background: var(--bg-card);
  border: 1px solid var(--border-color);
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-lg);
}

.card-header {
  background: var(--primary-gradient);
  border: none;
  padding: 1.5rem;
}

/* Modern Button Styles */
.btn {
  border-radius: 25px;
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: none;
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: "";
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.2),
    transparent
  );
  transition: left 0.5s;
}

.btn:hover::before {
  left: 100%;
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.btn-primary {
  background: var(--primary-gradient);
  color: white;
}

.btn-success {
  background: var(--secondary-gradient);
  color: var(--text-primary);
}

.btn-warning {
  background: var(--secondary-color);
  color: var(--text-primary);
}

.btn-info {
  background: var(--primary-color);
  color: white;
}

/* Modern Form Styles */
.form-control,
.form-select {
  border-radius: 10px;
  border: 2px solid var(--border-color);
  transition: all 0.3s ease;
  padding: 0.75rem 1rem;
  background: var(--bg-card);
  color: var(--text-primary);
}

.form-control:focus,
.form-select:focus {
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(46, 139, 87, 0.1);
  transform: translateY(-1px);
}

/* Gradient Text */
.text-gradient {
  background: var(--primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Glass Effect */
.glass-effect {
  background: rgba(248, 249, 250, 0.25);
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-color);
}

/* Animation Classes */
.fade-in {
  animation: fadeIn 0.6s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.slide-up {
  animation: slideUp 0.6s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Modern Navbar Enhancement */
.navbar {
  backdrop-filter: blur(10px);
  background: var(--bg-primary) !important;
  box-shadow: var(--shadow-sm);
  border-bottom: 1px solid var(--border-color);
}

/* Modern Footer Enhancement */
footer {
  background: var(--primary-gradient) !important;
  position: relative;
  overflow: hidden;
}

footer::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.1);
  z-index: 1;
}

footer .container {
  position: relative;
  z-index: 2;
}

/* Modern Alert Styles */
.alert {
  border-radius: 15px;
  border: none;
  backdrop-filter: blur(10px);
  border: 1px solid var(--border-color);
}

.alert-danger {
  background: var(--secondary-color);
  color: var(--text-primary);
  border-color: var(--secondary-dark);
}

.alert-success {
  background: var(--primary-light);
  color: white;
  border-color: var(--primary-color);
}

.alert-info {
  background: var(--primary-color);
  color: white;
  border-color: var(--primary-dark);
}

/* Modern Badge Styles */
.badge {
  border-radius: 20px;
  padding: 0.5em 1em;
  font-size: 0.75em;
  font-weight: 600;
}

/* Modern Modal Styles */
.modal-content {
  border-radius: 20px;
  border: none;
  box-shadow: var(--shadow-xl);
  backdrop-filter: blur(10px);
  background: var(--bg-card);
  border: 1px solid var(--border-color);
}

.modal-header {
  border-radius: 20px 20px 0 0;
  border-bottom: none;
}

/* Loading Spinner Enhancement */
.spinner-border {
  animation: spin 1s linear infinite, pulse 2s ease-in-out infinite alternate;
}

@keyframes pulse {
  from {
    opacity: 0.6;
  }
  to {
    opacity: 1;
  }
}

/* Responsive Enhancements */
@media (max-width: 768px) {
  .main-content {
    margin: 10px;
    border-radius: 15px;
  }

  .card {
    border-radius: 10px;
  }

  .btn {
    padding: 0.5rem 1rem;
    font-size: 0.9rem;
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--bg-secondary);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb {
  background: var(--primary-gradient);
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--secondary-gradient);
}
</style>

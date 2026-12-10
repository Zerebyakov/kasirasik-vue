import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { authService } from "../services/auth.services.js";

export const useAuthStore = defineStore("auth", () => {
  const user = ref(null);
  const token = ref(localStorage.getItem("token"));

  const loading = ref(false);
  const initialized = ref(false);

  const isAuthenticated = computed(() => Boolean(user.value && token.value));

  const role = computed(() => user.value?.role ?? null);
  const isAdmin = computed(() => role.value === "admin");
  const isCashier = computed(() => role.value === "kasir");

  function clearSession() {
    localStorage.removeItem("token");

    token.value = null;
    user.value = null;
    initialized.value = true;
  }

  async function login(credentials) {
    loading.value = true;

    try {
      const response = await authService.login(credentials);

      if (!response.token || !response.user) {
        throw new Error("Respons autentikasi tidak valid.");
      }

      if (!["admin", "kasir"].includes(response.user.role)) {
        throw new Error("Role pengguna tidak dikenali.");
      }

      localStorage.setItem("token", response.token);

      token.value = response.token;
      user.value = response.user;
      initialized.value = true;

      return response.user;
    } finally {
      loading.value = false;
    }
  }

  async function logout() {
    try {
      if (token.value) {
        await authService.logout();
      }
    } finally {
      clearSession();
    }
  }

  async function initializeAuth() {
    if (initialized.value) return;

    if (!token.value) {
      user.value = null;
      initialized.value = true;
      return;
    }

    loading.value = true;

    try {
      const currentUser = await authService.getCurrentUser();

      if (!currentUser || !["admin", "kasir"].includes(currentUser.role)) {
        clearSession();
        return;
      }

      user.value = currentUser;
      initialized.value = true;
    } catch (error) {
      if (error.response?.status === 401) {
        clearSession();
      } else {
        // Gangguan jaringan atau permission tidak menghapus sesi.
        // initialized tetap false agar dapat dicoba kembali.
        initialized.value = false;
        throw error;
      }
    } finally {
      loading.value = false;
    }
  }

  return {
    user,
    token,
    loading,
    initialized,
    role,
    isAuthenticated,
    isAdmin,
    isCashier,
    login,
    logout,
    initializeAuth,
    clearSession,
  };
});

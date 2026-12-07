import { defineStore } from "pinia";
import { ref, computed } from "vue";
import { authService } from "../services/auth.services";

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
  }

  async function login(credentials) {
    loading.value = true;

    try {
      const response = await authService.login(credentials);

      if (!response.token || !response.user) {
        throw new Error("Respons autentikasi tidak valid.");
      }

      token.value = response.token;
      user.value = response.user;

      localStorage.setItem("token", response.token);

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
      initialized.value = true;
      return;
    }

    loading.value = true;

    try {
      user.value = await authService.getCurrentUser();
    } catch (error) {
      if (error.response?.status === 401) {
        clearSession();
      } else {
        // Kegagalan jaringan atau permission tidak
        // otomatis dianggap sebagai logout.
        throw error;
      }
    } finally {
      loading.value = false;
      initialized.value = true;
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

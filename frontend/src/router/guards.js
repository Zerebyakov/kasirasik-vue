export function createAuthGuard(authStore) {
  return async (to) => {
    const requiresAuth = to.meta.requiresAuth;
    const guestOnly = to.meta.guestOnly;

    // Halaman publik tidak perlu memverifikasi sesi ke backend.
    if (!requiresAuth && !guestOnly) {
      return true;
    }

    try {
      await authStore.initializeAuth();
    } catch {
      return { name: "service-unavailable" };
    }

    const isLoggedIn = authStore.isAuthenticated;
    const requiredRoles = to.meta.roles;

    if (guestOnly && isLoggedIn) {
      if (authStore.isAdmin) {
        return { name: "admin-dashboard" };
      }

      if (authStore.isCashier) {
        return { name: "cashier-dashboard" };
      }

      return { name: "forbidden" };
    }

    if (requiresAuth && !isLoggedIn) {
      return {
        name: "login",
        query: { redirect: to.fullPath },
      };
    }

    if (requiredRoles?.length && !requiredRoles.includes(authStore.role)) {
      return isLoggedIn ? { name: "forbidden" } : { name: "login" };
    }

    return true;
  };
}

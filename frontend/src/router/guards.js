export function createAuthGuard(authStore) {
  return async (to) => {
    try {
      await authStore.initializeAuth();
    } catch {
      // Backend tidak dapat diverifikasi.
      return { name: "service-unavailable" };
    }

    const isLoggedIn = authStore.isAuthenticated;
    const requiredRoles = to.meta.roles;

    if (to.meta.guestOnly && isLoggedIn) {
      return authStore.role === "admin"
        ? { name: "admin-dashboard" }
        : authStore.role === "kasir"
          ? { name: "cashier-dashboard" }
          : { name: "forbidden" };
    }

    if (to.meta.requiresAuth && !isLoggedIn) {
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

<template>
    <div>
        <!-- Mobile backdrop -->
        <Transition name="fade">
            <div v-if="modelValue" class="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" @click="closeSidebar" />
        </Transition>

        <aside
            class="fixed inset-y-0 left-0 z-50 flex w-72 flex-col bg-slate-950 text-slate-300 transition-transform duration-300 lg:translate-x-0"
            :class="modelValue ? 'translate-x-0' : '-translate-x-full'">
            <!-- Brand -->
            <div class="flex h-20 items-center justify-between border-b border-white/10 px-6">
                <RouterLink to="/admin/dashboard" class="flex items-center gap-3">
                    <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                        <ShoppingCart :size="21" />
                    </div>

                    <div>
                        <p class="text-lg font-bold tracking-tight text-white">KasirAsik</p>
                        <p class="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                            Management System
                        </p>
                    </div>
                </RouterLink>

                <button class="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
                    aria-label="Tutup menu" @click="closeSidebar">
                    <X :size="20" />
                </button>
            </div>

            <!-- Navigation -->
            <nav class="flex-1 space-y-7 overflow-y-auto px-4 py-7">
                <div>
                    <p class="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        Overview
                    </p>

                    <RouterLink to="/admin/dashboard" class="sidebar-link" active-class="sidebar-link-active"
                        @click="closeSidebar">
                        <LayoutDashboard :size="19" />
                        <span>Dashboard</span>
                    </RouterLink>
                </div>

                <div>
                    <p class="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        Management
                    </p>

                    <RouterLink to="/admin/products" class="sidebar-link" active-class="sidebar-link-active"
                        @click="closeSidebar">
                        <Package :size="19" />
                        <span>Produk</span>
                    </RouterLink>

                    <RouterLink to="/admin/categories" class="sidebar-link" active-class="sidebar-link-active"
                        @click="closeSidebar">
                        <Tags :size="19" />
                        <span>Kategori</span>
                    </RouterLink>

                    <RouterLink to="/admin/users" class="sidebar-link" active-class="sidebar-link-active"
                        @click="closeSidebar">
                        <Users :size="19" />
                        <span>Pengguna</span>
                    </RouterLink>
                </div>

                <div>
                    <p class="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500">
                        Reports
                    </p>

                    <RouterLink to="/admin/history-transaction" class="sidebar-link" active-class="sidebar-link-active"
                        @click="closeSidebar">
                        <ReceiptText :size="19" />
                        <span>Riwayat Transaksi</span>
                    </RouterLink>
                </div>
            </nav>

            <!-- Footer -->
            <div class="border-t border-white/10 p-4">
                <div class="rounded-xl bg-white/5 p-4">
                    <div class="mb-2 flex items-center gap-2 text-white">
                        <ShieldCheck :size="17" />
                        <span class="text-xs font-semibold">Admin Workspace</span>
                    </div>
                    <p class="text-xs leading-5 text-slate-500">
                        Kelola operasional toko melalui satu dashboard.
                    </p>
                </div>

                <p class="mt-4 text-center text-[10px] text-slate-600">
                    KasirAsik Dashboard · v1.0
                </p>
            </div>
        </aside>
    </div>
</template>

<script setup>
import {
    LayoutDashboard,
    Package,
    Tags,
    Users,
    ReceiptText,
    ShoppingCart,
    ShieldCheck,
    X,
} from "@lucide/vue";

defineProps({
    modelValue: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(["update:modelValue"])
function closeSidebar() {
    emit("update:modelValue", false)
}

</script>

<style scoped>
.sidebar-link {
    @apply mb-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-400 transition-colors duration-200 hover:bg-white/5 hover:text-white;
}

.sidebar-link-active {
    @apply bg-blue-600 text-white shadow-lg shadow-blue-950/30 hover:bg-blue-600 hover:text-white;
}
</style>
<template>
    <div>
        <DashboardHeader title="Dashboard Overview"
            description="Pantau ringkasan penjualan, transaksi, produk, dan aktivitas toko Anda." />

        <!-- Demo notice -->
        <div class="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <Info :size="19" class="mt-0.5 shrink-0 text-amber-600" />
            <div>
                <p class="text-sm font-semibold text-amber-900">Mode data demonstrasi</p>
                <p class="mt-1 text-xs leading-5 text-amber-800">
                    Angka dan transaksi di halaman ini masih berupa contoh. Data aktual akan
                    dihubungkan ke API backend pada tahap integrasi.
                </p>
            </div>
        </div>

        <!-- Statistics -->
        <section class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Total Pendapatan" :value="formatCurrency(12580000)" :trend="12.8" :icon="Wallet"
                color="blue" />

            <StatCard title="Total Transaksi" value="248" :trend="8.2" :icon="ShoppingBag" color="violet" />

            <StatCard title="Total Produk" value="156" :trend="4.5" :icon="Package" color="emerald" />

            <StatCard title="Total Pengguna" value="12" :trend="-2.1" :icon="Users" color="amber" />
        </section>

        <!-- Main dashboard content -->
        <section class="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            <!-- Sales chart -->
            <div class="surface-card p-5 sm:p-6 xl:col-span-2">
                <div class="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <h2 class="text-base font-bold text-slate-900">Ringkasan Penjualan</h2>
                        <p class="mt-1 text-xs text-slate-400">
                            Performa penjualan selama 7 hari terakhir
                        </p>
                    </div>

                    <div
                        class="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600">
                        <CalendarDays :size="15" />
                        7 Hari Terakhir
                        <ChevronDown :size="14" />
                    </div>
                </div>

                <div class="mt-7">
                    <div class="flex items-end gap-3">
                        <h3 class="text-2xl font-bold text-slate-900">
                            {{ formatCurrency(12580000) }}
                        </h3>
                        <span class="mb-1 inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                            <TrendingUp :size="14" />
                            12.8%
                        </span>
                    </div>
                    <p class="mt-1 text-xs text-slate-400">Total pendapatan pada periode contoh</p>
                </div>

                <div class="mt-6">
                    <svg viewBox="0 0 700 230" class="h-auto w-full overflow-visible" role="img"
                        aria-label="Grafik demonstrasi penjualan selama tujuh hari">
                        <defs>
                            <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.22" />
                                <stop offset="100%" stop-color="#3b82f6" stop-opacity="0" />
                            </linearGradient>
                        </defs>

                        <g stroke="#e2e8f0" stroke-dasharray="4 5">
                            <line x1="45" y1="25" x2="680" y2="25" />
                            <line x1="45" y1="75" x2="680" y2="75" />
                            <line x1="45" y1="125" x2="680" y2="125" />
                            <line x1="45" y1="175" x2="680" y2="175" />
                        </g>

                        <path d="M45 155 L150 125 L255 140 L360 75 L465 95 L570 45 L680 65 L680 195 L45 195 Z"
                            fill="url(#salesGradient)" />

                        <polyline points="45,155 150,125 255,140 360,75 465,95 570,45 680,65" fill="none"
                            stroke="#2563eb" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" />

                        <g fill="#ffffff" stroke="#2563eb" stroke-width="3">
                            <circle cx="45" cy="155" r="5" />
                            <circle cx="150" cy="125" r="5" />
                            <circle cx="255" cy="140" r="5" />
                            <circle cx="360" cy="75" r="5" />
                            <circle cx="465" cy="95" r="5" />
                            <circle cx="570" cy="45" r="5" />
                            <circle cx="680" cy="65" r="5" />
                        </g>

                        <g fill="#94a3b8" font-size="11" text-anchor="middle">
                            <text x="45" y="218">Sen</text>
                            <text x="150" y="218">Sel</text>
                            <text x="255" y="218">Rab</text>
                            <text x="360" y="218">Kam</text>
                            <text x="465" y="218">Jum</text>
                            <text x="570" y="218">Sab</text>
                            <text x="680" y="218">Min</text>
                        </g>
                    </svg>
                </div>
            </div>

            <!-- Quick summary -->
            <div class="surface-card p-5 sm:p-6">
                <div class="flex items-center justify-between">
                    <div>
                        <h2 class="text-base font-bold text-slate-900">Ringkasan Toko</h2>
                        <p class="mt-1 text-xs text-slate-400">Informasi operasional</p>
                    </div>
                    <div class="rounded-lg bg-blue-50 p-2 text-blue-600">
                        <Activity :size="19" />
                    </div>
                </div>

                <div class="mt-6 space-y-5">
                    <div v-for="item in storeSummary" :key="item.label" class="flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3">
                            <div class="flex h-9 w-9 items-center justify-center rounded-xl" :class="item.background">
                                <component :is="item.icon" :size="17" :class="item.foreground" />
                            </div>
                            <span class="text-sm text-slate-500">{{ item.label }}</span>
                        </div>

                        <span class="text-sm font-bold text-slate-800">{{ item.value }}</span>
                    </div>
                </div>

                <div class="mt-7 rounded-xl bg-slate-50 p-4">
                    <p class="text-xs font-semibold text-slate-700">Catatan</p>
                    <p class="mt-1 text-xs leading-5 text-slate-500">
                        Ringkasan ini menggunakan nilai contoh dan belum mencerminkan kondisi
                        toko sebenarnya.
                    </p>
                </div>
            </div>
        </section>

        <!-- Recent transactions -->
        <section class="surface-card mt-6 overflow-hidden">
            <div class="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
                <div>
                    <h2 class="text-base font-bold text-slate-900">Transaksi Terbaru</h2>
                    <p class="mt-1 text-xs text-slate-400">Contoh aktivitas transaksi toko</p>
                </div>

                <RouterLink to="/admin/history-transaction"
                    class="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 transition hover:text-blue-700">
                    Lihat semua
                    <ArrowUpRight :size="15" />
                </RouterLink>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full min-w-[650px] text-left">
                    <thead>
                        <tr class="bg-slate-50/80 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                            <th class="px-6 py-4">ID Transaksi</th>
                            <th class="px-6 py-4">Kasir</th>
                            <th class="px-6 py-4">Tanggal</th>
                            <th class="px-6 py-4">Total</th>
                            <th class="px-6 py-4">Status</th>
                        </tr>
                    </thead>

                    <tbody class="divide-y divide-slate-100">
                        <tr v-for="transaction in transactions" :key="transaction.id"
                            class="transition hover:bg-slate-50/70">
                            <td class="px-6 py-4 text-sm font-semibold text-slate-800">
                                {{ transaction.id }}
                            </td>
                            <td class="px-6 py-4 text-sm text-slate-600">
                                {{ transaction.cashier }}
                            </td>
                            <td class="px-6 py-4 text-sm text-slate-500">
                                {{ transaction.date }}
                            </td>
                            <td class="px-6 py-4 text-sm font-semibold text-slate-800">
                                {{ formatCurrency(transaction.total) }}
                            </td>
                            <td class="px-6 py-4">
                                <span
                                    class="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
                                    {{ transaction.status }}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</template>


<script setup>
import {
    Info,
    Wallet,
    ShoppingBag,
    Package,
    Users,
    CalendarDays,
    ChevronDown,
    TrendingUp,
    Activity,
    UserRound,
    Boxes,
    ReceiptText,
    ArrowUpRight,
} from "@lucide/vue";
import DashboardHeader from "../../components/dashboard/DashboardHeader.vue";
import StatCard from "../../components/dashboard/StatCard.vue";

const storeSummary = [
    {
        label: "Produk tersedia",
        value: "142",
        icon: Boxes,
        background: "bg-emerald-50",
        foreground: "text-emerald-600",
    },
    {
        label: "Total kategori",
        value: "18",
        icon: Package,
        background: "bg-violet-50",
        foreground: "text-violet-600",
    },
    {
        label: "Pengguna aktif",
        value: "10",
        icon: UserRound,
        background: "bg-blue-50",
        foreground: "text-blue-600",
    },
    {
        label: "Transaksi hari ini",
        value: "36",
        icon: ReceiptText,
        background: "bg-amber-50",
        foreground: "text-amber-600",
    },
];

const transactions = [
    {
        id: "TRX-2026-001",
        cashier: "Andi",
        date: "08 Des 2026, 09:15",
        total: 250000,
        status: "Selesai",
    },
    {
        id: "TRX-2026-002",
        cashier: "Siti",
        date: "08 Des 2026, 10:20",
        total: 175000,
        status: "Selesai",
    },
    {
        id: "TRX-2026-003",
        cashier: "Budi",
        date: "08 Des 2026, 11:05",
        total: 320000,
        status: "Selesai",
    },
    {
        id: "TRX-2026-004",
        cashier: "Andi",
        date: "08 Des 2026, 12:10",
        total: 95000,
        status: "Selesai",
    },
];

function formatCurrency(value) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(value);
}
</script>

<style scoped>

</style>
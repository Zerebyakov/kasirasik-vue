<template>
    <div class="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div class="overflow-x-auto">
            <table class="w-full min-w-[650px] text-left">
                <thead>
                    <tr class="bg-slate-50">
                        <th v-for="column in columns" :key="column.key"
                            class="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500"
                            :class="column.align === 'right' ? 'text-right' : ''">
                            {{ column.label }}
                        </th>
                    </tr>
                </thead>

                <tbody class="divide-y divide-slate-100">
                    <tr v-if="loading">
                        <td :colspan="columns.length" class="px-5 py-12 text-center text-sm text-slate-400">
                            <LoaderCircle :size="22" class="mx-auto mb-2 animate-spin text-blue-500" />
                            Memuat data...
                        </td>
                    </tr>

                    <tr v-else-if="!rows.length">
                        <td :colspan="columns.length" class="px-5 py-14 text-center">
                            <PackageOpen :size="30" class="mx-auto mb-3 text-slate-300" />
                            <p class="text-sm font-semibold text-slate-600">{{ emptyMessage }}</p>
                            <p class="mt-1 text-xs text-slate-400">
                                Data yang sesuai belum tersedia.
                            </p>
                        </td>
                    </tr>

                    <tr v-for="(row, index) in rows" v-else :key="row[rowKey] ?? index"
                        class="transition hover:bg-slate-50/70">
                        <td v-for="column in columns" :key="column.key" class="px-5 py-4 text-sm text-slate-600"
                            :class="column.align === 'right' ? 'text-right' : ''">
                            <slot :name="`cell-${column.key}`" :row="row" :value="row[column.key]" :index="index">
                                {{ row[column.key] ?? "-" }}
                            </slot>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    </div>
</template>
<script setup>
import { LoaderCircle, PackageOpen } from "@lucide/vue";

defineProps({
    columns: {
        type: Array,
        required: true,
    },
    rows: {
        type: Array,
        default: () => [],
    },
    loading: {
        type: Boolean,
        default: false,
    },
    emptyMessage: {
        type: String,
        default: "Tidak ada data",
    },
    rowKey: {
        type: String,
        default: "id",
    },
});
</script>

<style scoped>

</style>
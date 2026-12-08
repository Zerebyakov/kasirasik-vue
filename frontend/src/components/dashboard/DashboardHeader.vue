<template>
    <div class="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
            <div class="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
                <span>Workspace</span>
                <span>/</span>
                <span class="text-blue-600">Admin</span>
            </div>

            <h1 class="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {{ title }}
            </h1>

            <p class="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
                {{ description }}
            </p>
        </div>

        <div class="flex items-center gap-2 text-xs font-medium text-slate-500">
            <CalendarDays :size="16" />
            <span>{{ currentDate }}</span>
        </div>
    </div>
</template>
<script setup>
import { computed } from "vue";
import { CalendarDays } from "@lucide/vue";

defineProps({
    title: {
        type: String,
        default: "Dashboard",
    },
    description: {
        type: String,
        default: "Ringkasan aktivitas dan performa toko Anda.",
    },
});

const currentDate = computed(() => {
    return new Intl.DateTimeFormat("id-ID", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
    }).format(new Date());
});
</script>

<style scoped>

</style>
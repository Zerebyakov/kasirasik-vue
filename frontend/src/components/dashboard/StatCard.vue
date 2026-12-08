<template>
    <div class="surface-card p-5 transition duration-200 hover:-translate-y-1 hover:shadow-md">
        <div class="flex items-start justify-between gap-3">
            <div>
                <p class="text-sm font-medium text-slate-500">{{ title }}</p>
                <h3 class="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                    {{ value }}
                </h3>
            </div>

            <div class="flex h-11 w-11 items-center justify-center rounded-xl" :class="iconBackground">
                <component :is="iconComponent" :size="21" :class="iconColor" />
            </div>
        </div>

        <div class="mt-5 flex flex-wrap items-center gap-2">
            <span class="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold" :class="trend >= 0
                ? 'bg-emerald-50 text-emerald-700'
                : 'bg-red-50 text-red-700'">
                <TrendingUp v-if="trend >= 0" :size="13" />
                <TrendingDown v-else :size="13" />
                {{ Math.abs(trend) }}%
            </span>

            <span class="text-xs text-slate-400">dibanding periode sebelumnya</span>
        </div>
    </div>
</template>


<script setup>
import { computed } from "vue";
import { TrendingUp, TrendingDown } from "@lucide/vue";

const props = defineProps({
    title: {
        type: String,
        required: true,
    },
    value: {
        type: [String, Number],
        required: true,
    },
    trend: {
        type: Number,
        default: 0,
    },
    icon: {
        type: Object,
        required: true,
    },
    color: {
        type: String,
        default: "blue",
    },
});

const iconComponent = computed(() => props.icon);

const colorMap = {
    blue: ["bg-blue-50", "text-blue-600"],
    violet: ["bg-violet-50", "text-violet-600"],
    emerald: ["bg-emerald-50", "text-emerald-600"],
    amber: ["bg-amber-50", "text-amber-600"],
};

const iconBackground = computed(
    () => colorMap[props.color]?.[0] || colorMap.blue[0],
);

const iconColor = computed(
    () => colorMap[props.color]?.[1] || colorMap.blue[1],
);
</script>

<style scoped>

</style>
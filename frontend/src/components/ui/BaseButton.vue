<template>
    <button :type="type" :disabled="disabled || loading"
        class="inline-flex items-center justify-center gap-2 rounded-xl text-sm font-semibold transition duration-200 disabled:cursor-not-allowed disabled:opacity-50"
        :class="[
            sizeClasses,
            variantClasses,
            block ? 'w-full' : '',
        ]" @click="$emit('click', $event)">
        <LoaderCircle v-if="loading" :size="17" class="animate-spin" />
        <slot />
    </button>
</template>
<script setup>
import { LoaderCircle } from "@lucide/vue";
import { computed } from "vue";


const props = defineProps({
    type: {
        type: String,
        default: "button",
    },
    variant: {
        type: String,
        default: "primary",
    },
    size: {
        type: String,
        default: "md",
    },
    disabled: {
        type: Boolean,
        default: false,
    },
    loading: {
        type: Boolean,
        default: false,
    },
    block: {
        type: Boolean,
        default: false,
    },
});

defineEmits(["click"]);

const sizeClasses = computed(() => ({
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-2.5",
    lg: "px-5 py-3",
}[props.size]));

const variantClasses = computed(() => ({
    primary: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
    secondary: "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
    danger: "bg-red-600 text-white hover:bg-red-700",
    ghost: "text-slate-600 hover:bg-slate-100",
}[props.variant]));
</script>

<style scoped>

</style>
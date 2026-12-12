<template>
    <Teleport to="body">
        <Transition name="modal">
            <div v-if="modelValue"
                class="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm"
                @click.self="close" @keydown.esc="close">
                <div class="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl" role="dialog"
                    aria-modal="true" :aria-labelledby="titleId">
                    <div class="flex items-start justify-between border-b border-slate-100 px-6 py-5">
                        <div>
                            <h2 :id="titleId" class="text-lg font-bold text-slate-900">
                                {{ title }}
                            </h2>
                            <p v-if="description" class="mt-1 text-sm text-slate-500">
                                {{ description }}
                            </p>
                        </div>

                        <button type="button"
                            class="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                            aria-label="Tutup modal" @click="close">
                            <X :size="19" />
                        </button>
                    </div>

                    <div class="max-h-[70vh] overflow-y-auto p-6">
                        <slot />
                    </div>

                    <div v-if="$slots.footer"
                        class="flex items-center justify-end gap-3 border-t border-slate-100 bg-slate-50/70 px-6 py-4">
                        <slot name="footer" />
                    </div>
                </div>
            </div>
        </Transition>
    </Teleport>
</template>

<script setup>
import { useId } from "vue";
import { X } from "@lucide/vue";

defineProps({
    modelValue: {
        type: Boolean,
        default: false,
    },
    title: {
        type: String,
        default: "Dialog",
    },
    description: {
        type: String,
        default: "",
    },
});

const emit = defineEmits(["update:modelValue", "close"]);
const titleId = useId();

function close() {
    emit("update:modelValue", false);
    emit("close");
}
</script>

<style scoped>
.modal-enter-active,
.modal-leave-active {
    transition: opacity 0.2s ease;
}

.modal-enter-active>div,
.modal-leave-active>div {
    transition: transform 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
    opacity: 0;
}

.modal-enter-from>div,
.modal-leave-to>div {
    transform: translateY(12px) scale(0.98);
}
</style>

<style scoped>

</style>
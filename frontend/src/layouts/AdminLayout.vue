<template>
    <div class="min-h-screen bg-slate-50">
        <Sidebar v-model="sidebarOpen" class="admin-sidebar" />

        <div class="min-h-screen transition-all duration-300 lg:pl-72">
            <Topbar @toggle-sidebar="sidebarOpen = !sidebarOpen" />

            <main class="mx-auto w-full max-w-[1600px] p-4 sm:p-6 lg:p-8">
                <RouterView />
            </main>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";
import Sidebar from "../components/dashboard/Sidebar.vue";
import Topbar from "../components/dashboard/Topbar.vue";

const sidebarOpen = ref(false);
</script>

<style scoped>

</style>
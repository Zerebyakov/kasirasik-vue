<template>
    <div>

    </div>
</template>

<script setup>
import { reactive, ref } from 'vue';
import { productService } from '../../services/product.services';



const coloumns = [
    {key:"name", label:"Kategori"},
    {key:"actions", label:"Aksi", align:"right"},
]



const categories = ref([])

const form = reactive({
    name:""
});



async function loadCategories() {
    const response = await productService.getCategories();
    
}

</script>

<style scoped>

</style>
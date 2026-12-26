<script setup lang="ts">
import StandaloneListRow from './StandaloneListRow.vue';

const props = defineProps<{
    cells: object,
    listInfo: any,
}>()

</script>

<template>
    <StandaloneListRow :cells="cells" :listInfo="listInfo" :isHeader="false">
    </StandaloneListRow>
</template>
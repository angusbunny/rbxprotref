<script setup lang="ts">
import StandaloneListEntry from './StandaloneListEntry.vue';
import StandaloneListRow from './StandaloneListRow.vue';

defineProps(["item"])
</script>

<template>
    <div class="surface list">
        <StandaloneListRow style="color: var(--text-secondary);" :cells="item.header.cells" :listInfo="item.listInfo"
            :isHeader=true />
        <div v-for="(cell) in item.items">
            <StandaloneListEntry :cells="cell" :listInfo="item.listInfo" />
        </div>
    </div>
</template>

<style scoped>
.list {
    padding-top: 4px;
    padding-top: 4px;
}
</style>
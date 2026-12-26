<script setup lang="ts">
import ListEntry from './ListEntry.vue';
import ListRow from './ListRow.vue';

defineProps(["content"])
</script>

<template>
    <div class="surface list">
        <ListRow style="color: var(--text-secondary);" index="#" type="TYPE" field="FIELD" size="SIZE" isHeader=true />
        <div v-for="(item, index) in content">
            <ListEntry :item="item" :index="index as number + 1" :depth="0" />
        </div>
    </div>
</template>

<style scoped>
.list {
    padding-top: 4px;
    padding-top: 4px;
}
</style>
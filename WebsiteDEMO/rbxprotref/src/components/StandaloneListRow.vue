<script setup lang="ts">

const props = defineProps<{
    cells: object,
    listInfo: any,
    isHeader: boolean,
}>()

</script>

<template>
    <div class="row" :class="{ header: isHeader }" :style="{ '--cols': listInfo.columns.join(' ') }">
        <span v-for="(cell, index) in cells"
            :data-kind="listInfo.getDataKind && listInfo.getDataKind(index, cell, isHeader)">{{
                cell }}</span>
    </div>
</template>

<style scoped>
.row {
    display: grid;
    grid-template-columns: var(--cols);
    align-items: center;
    gap: 16px;
    border-top: 1px solid var(--edge);
    padding-top: 6px;
    padding-bottom: 6px;
}


.row>* {
    min-width: 0;
    padding-left: 8px;
}

.list-field {
    font-weight: bold;
}

.list-field-cell {
    display: flex;
    align-items: center;
    flex-direction: row;
    gap: 8px;
}

.header .list-field {
    font-weight: 400;
}

.header {
    border-top: 0;
}
</style>

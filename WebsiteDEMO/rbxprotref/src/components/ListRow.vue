<template>
    <div class="row" :class="{ header: isHeader }">
        <div style="flex: 0 0 44px; padding-left: 12px; display: flex; align-items: center; gap: 8px;">
            <span>{{ index }}</span>
        </div>
        <span :data-kind="wireTypeKind(type)" style="flex: 0 0 40px;">{{ type }}</span>
        <div class="list-field-cell" style="flex: 1;">
            <div style="width: 1.5em; height: 1.5em; flex-shrink: 0;">
                <button style="width: 100%; height: 100%;" class="collapse-btn" v-if="onCollapse"
                    @click="$emit('onCollapse')">
                    <ChevronIcon :open="isOpen" />
                </button>
            </div>
            <span class="list-field">{{ field }}</span>
            <slot />
        </div>
        <span style="flex: 0 0 32px; text-align: right; padding-right: 8px;">{{ size }}</span>
    </div>
</template>

<style scoped>
.row {
    display: flex;
    align-items: center;
    gap: 16px;
    border-top: 1px solid var(--edge);
    padding-top: 6px;
    padding-bottom: 6px;

    padding-left: calc(v-bind(depth) * 16px);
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

<script setup lang="ts">
defineProps(["index", "type", "field", "size", "isHeader", "onCollapse", "isOpen", "depth"])

import { wireTypeKind } from '../wireTypes'
import ChevronIcon from './ChevronIcon.vue';

</script>
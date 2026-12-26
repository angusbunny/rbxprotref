<script setup lang="ts">
import List from './List.vue';
import type { Packet } from '../PacketParser.ts'

defineProps<{
    packet: Packet
}>()

</script>

<template>
    <div class="layout">
        <h2 class="layout-title">Layout</h2>
        <List class="layout-list" :content="packet.fields" />
    </div>
</template>

<style scoped>
.layout-title {
    /*font-size: var(--font-medium);*/
}

.layout {
    display: flex;
    flex-direction: column;
    /*padding: 20px;*/
    /*gap: 16px;*/
}

.layout-list {
    margin-top: 8px;
    font-size: var(--font-tiny);
}
</style>
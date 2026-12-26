<script setup lang="ts">
import RoundLabel from './RoundLabel.vue'
import type { Packet } from '../PacketParser.ts'

defineProps<{
    packet: Packet
}>()

</script>


<template>
    <header class="packet-header">
        <div>
            <h1>{{ packet.name }}</h1>
            <span v-if="packet.inferred" class="inferred-lable">Inferred Name</span>
        </div>
        <p style="color: var(--text-secondary)">{{ packet.description }}</p>
        <div style="display: flex; flex-direction: row; gap: 8px;">
            <RoundLabel name="ID" :value="`0x${packet.id.toString(16).toUpperCase()}`" />
            <RoundLabel name="YEAR" :value="packet.year" />
            <RoundLabel name="DIRECTION" :value="packet.direction" />
        </div>
    </header>
</template>

<style scoped>
.packet-header {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
}

.inferred-lable {
    color: var(--text-secondary);
    font-size: var(--font-tiny);
    font-style: italic;
}

p {
    font-size: var(--font-small);
}

h1 {
    text-box: trim-both cap alphabetic;
}
</style>
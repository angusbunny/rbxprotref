<script setup lang="ts">
import { getPacket } from '../PacketParser.ts';
import PacketHeader from '../components/PacketHeader.vue';
import PacketLayout from '../components/PacketLayout.vue';
import { useRoute } from 'vue-router'
import { computed } from 'vue'

const route = useRoute()

const packet = computed(() => {
    const name = route.params.packet ?? ''
    return getPacket(name as string)
})
</script>

<template>
    <div>
        <PacketHeader :packet="packet" />
        <hr style="margin-top: 8px;" class="divider">
    </div>
    <PacketLayout :packet="packet" />
</template>
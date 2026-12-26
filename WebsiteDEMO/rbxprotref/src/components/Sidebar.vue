<script setup lang="ts">
import { getPackets } from '../PacketParser.ts';
import HierachyChapter from './HierachyChapter.vue';
import type { HierachyItem } from './HierachyChapter.vue'


const hierachy: HierachyItem[] = [
    {
        key: '1.', value: 'Welcome', items:
            [
                { key: '1.1.', value: 'Introduction' },
                { key: '1.2.', value: 'Disclaimer' },
                { key: '1.3.', value: 'Intention' },
                { key: '1.4.', value: 'Contact' }
            ],
    },
    {
        key: '2.', value: 'Definitions', items:
            [
                { key: '2.1.', value: 'Wire Types' },
                { key: '2.2.', value: 'Terminology' },
            ],
    },
    {
        key: '3.', value: 'Reference', items: getPackets().map(function (value) {
            return { key: `0x${value.id.toString(16).toUpperCase()}`, value: value.name, routerName: "reference", index: value.id }
        })
    }
];

</script>

<template>
    <HierachyChapter :entries="hierachy" />
</template>

<style lang="css" scoped>
.sidebar-title {}
</style>
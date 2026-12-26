<script setup lang="ts">
import StandaloneList from '../components/StandaloneList.vue';
import { wireTypeKind } from '../wireTypes.ts';

const bullshit = {
    header: {
        cells: ["Wire Type", "Description"]
    },
    listInfo: {
        columns: ["20%", "80%"],
        getDataKind: function (index: number, cell: string, isHeader: boolean) {
            if (index === 0 && !isHeader) {
                return wireTypeKind(cell);
            }
            return "";
        },
    },
    items: [
        ["u64", "Unsigned 64 bit Integer"],
        ["u32", "Unsigned 32 bit Integer"],
        ["u16", "Unsigned 16 bit Integer"],
        ["u8", "Unsigned 8 bit Integer"],
        ["s64", "Signed 64 bit Integer"],
        ["s32", "Signed 32 bit Integer"],
        ["s16", "Signed 16 bit Integer"],
        ["s8", "Signed 8 bit Integer"],
        ["VarInt", "Variable length Integer"],
        ["VarString", "String whose length is stored as a VarInt"],
        ["FixedString", "String whose length is a u32"],
        ["Bool", "Boolean"],
        ["float", "Float"],
        ["Value", "An Engine Value, can hold any representable Value that a property may store"],
        ["Instance", "An Engine Instance"],
        ["PropDirtySet", "PropertyDirtySet, a 256 Bit BitSet"],
        ["SharedStrings", "SharedString collection"],
        ["CFrame", "CFrame as it is in the Engine"],
        ["Vector2", "Vector2 ;3"],
        ["Vector3", "Vector3 ;3"],
    ]
}

</script>

<template>
    <div>
        <h1>Wire Types</h1>
        <hr class="divider">
    </div>
    <a>Each field is encoded as a specific format, called a "Wire Type". This page describes all Wire
        Types that have been used in this reference.</a>
    <StandaloneList class=wiretype-list :item="bullshit">

    </StandaloneList>
</template>

<style scoped>
table {
    border-collapse: collapse;
}

tr {
    border-bottom: 1px solid var(--edge);
}

.wiretype-list {
    font-size: var(--font-nigga);
}
</style>
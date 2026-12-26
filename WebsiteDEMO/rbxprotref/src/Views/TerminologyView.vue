<script setup lang="ts">
import StandaloneList from '../components/StandaloneList.vue';

const bullshit = {
    header: {
        cells: ["Short Name", "Full Name", "Description"]
    },
    listInfo: {
        columns: ["10%", "30%", "50%"],
    },
    items: [
        ["ISR", "Instance State Replicator", "Responsible for replicating modern features; FACS,Physics..."],
        ["FACS", "Facial Animation Coding System", "Facial Expressions"],
        ["LR", "Large Replicator", "Responsible for replicating NetAssets"],
        ["LC", "Layered Clothing"],
        ["PV", "Position Velocity"],
        ["RbxTransport", "", "Roblox's QUIC implementation"],
        ["Schema", "", "The NetworkSchema holds all networked properties,events,..."],
        ["NetAsset", "", "Asset that got created in runtime, part of the LR"],
    ]
}

</script>

<template>
    <div>
        <h1>Terminology</h1>
        <hr class="divider">
    </div>

    <p>This page contains the definitions of internal Roblox terms that I've used in this reference.</p>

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

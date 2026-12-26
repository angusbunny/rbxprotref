<template>
    <div class="surface pill-rounded-div">
        <span style="color: var(--text-secondary);">
            {{ name + " " }}
        </span>
        <span>
            {{ value }}
        </span>
    </div>
</template>

<script setup lang="ts">
defineProps(['name', "value"])
</script>

<script setup lang="ts">
import RoundLabel from "./RoundLabel.vue"


defineProps(["item"])
</script>

<template>
    <RoundLabel v-if="item.removed" class="list-field-attribute attribute-removed" name="" value=REMOVED />
    <RoundLabel v-if="item.condition" class="list-field-attribute attribute-condition" name=""
        :value="item.condition" />
    <RoundLabel v-if="item.arrayLength" class="list-field-attribute attribute-array" name="Array Length"
        :value="item.arrayLength" />
    <RoundLabel v-if="item.description" class="list-field-attribute attribute-description" name="Description"
        :value="item.description" />
    <RoundLabel v-if="item.unk" class="list-field-attribute attribute-unk" name="" value=Unknown />
</template>
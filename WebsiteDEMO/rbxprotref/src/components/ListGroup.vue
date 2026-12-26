<script setup lang="ts">
import { ref } from 'vue'
import ListRow from './ListRow.vue';
import RoundLabel from './RoundLabel.vue';
import FieldAttributes from './FieldAttributes.vue';

const isOpen = ref(true);

function penis() {
    isOpen.value = !isOpen.value;
}

defineOptions({
    inheritAttrs: false
})

defineProps(["fieldCount", "item"])

</script>

<template>
    <ListRow v-bind="$attrs" :isOpen="isOpen" onCollapse=True @onCollapse="penis">
        <RoundLabel class="list-field-attribute attribute-fieldcount" name="" :value="`${fieldCount} Fields`" />
        <FieldAttributes :item="item" />
    </ListRow>
    <div v-show="isOpen">
        <slot />
    </div>
</template>
<script setup lang="ts">
import ListRow from './ListRow.vue';
import ListGroup from './ListGroup.vue';
import { wireTypeSize } from '../wireTypes'
import FieldAttributes from './FieldAttributes.vue';

defineProps(["item", "index", "depth"])

</script>

<template>
    <ListRow :depth="depth" v-if="item.type != 'Struct'" :index="index" :type="item.type" :field="item.name"
        :size="wireTypeSize(item.type)">
        <FieldAttributes :item="item" />
    </ListRow>
    <ListGroup v-if="item.type == 'Struct'" :item="item" :depth="depth" :index="index" :type="item.type"
        :field="item.name" :fieldCount="item.fields.length" size="">
        <div v-for="(item, index2) in item.fields">
            <ListEntry :item="item" :index="`${index}.${index2 as number + 1}`" :depth="depth + 1" />
        </div>
    </ListGroup>
</template>
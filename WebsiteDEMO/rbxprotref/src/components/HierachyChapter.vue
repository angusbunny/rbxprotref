<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router';

export interface HierachyItem {
    index?: number;
    key: string;
    value: string;
    routerName?: string;
    items?: HierachyItem[]
}

const props = defineProps<{
    entries: HierachyItem[],
    _depth?: number
}>()

const sortedItems = computed(() =>
    [...props.entries].sort((a, b) => (b.index ?? 0) - (a.index ?? 0))
)
</script>

<template>
    <ol class="sidebar-list">
        <li :class="{ chapter: _depth == 0 }" v-for="item in sortedItems">
            <RouterLink class="router" :to="{ name: item.routerName ?? item.value, params: { packet: item.value } }">
                <strong>{{ item.key }}</strong>
                {{ item.value }}
            </RouterLink>
            <HierachyChapter class=nested :_depth="_depth ?? 0 + 1" style="padding-left: 20px;"
                v-if="item.items?.length" :entries="item.items" />
        </li>
    </ol>
</template>

<style lang="css" scoped>
.sidebar-list {
    padding-left: 0px;
    list-style: none;
    font-size: 14px;
    line-height: 2.2em;
}

.chapter>a {
    font-weight: bold;
}

.nested {
    position: relative;
    padding-left: 20px;
}

.nested::before {
    content: "";
    position: absolute;
    left: 6px;
    top: 4px;
    bottom: 4px;
    width: 1px;
    background: var(--edge);
}
</style>
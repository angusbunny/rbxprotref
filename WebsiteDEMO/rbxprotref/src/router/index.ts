import { createRouter, createWebHistory } from "vue-router";
import PacketInspectorView from "../Views/PacketInspectorView.vue";
import IntroductionView from "../Views/IntroductionView.vue";
import DisclaimerView from "../Views/DisclaimerView.vue";
import IntentionView from "../Views/IntentionView.vue";
import ContactView from "../Views/ContactView.vue";
import DefinitionView from "../Views/DefinitionView.vue";
import WireTypesView from "../Views/WireTypesView.vue";
import TerminologyView from "../Views/TerminologyView.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {path: "/", redirect: "/Welcome"},
        {name: 'reference', path: "/reference/:packet", component: PacketInspectorView},
        {name: "Introduction", path: "/Introduction", component: IntroductionView},
        {name: "Welcome", path: "/Welcome", component: IntroductionView},
        {name: "Disclaimer", path: "/Disclaimer", component: DisclaimerView},
        {name: "Intention", path: "/Intention", component: IntentionView},
        {name: "Contact", path: "/Contact", component: ContactView},
        {name: "Definitions", path: "/Definitions", component: DefinitionView},
        {name: "Wire Types", path: "/WireTypes", component: WireTypesView},
        {name: "Terminology", path: "/Terminology", component: TerminologyView},
        {name: "Reference", path: "/Introduction", component: IntroductionView},
    ]
})

export default router
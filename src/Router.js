import { createRouter, createWebHistory } from "vue-router";
import LolComponent from "./components/LolComponent"
import StormlightComponent from "./components/StormlightComponent"
import MistbornComponent from "./components/MistbornComponent"

const myRoutes = [
    {path:'/lol', component: LolComponent},
    {path:'/stormlight', component: StormlightComponent},
    {path:'/mistborn', component: MistbornComponent}
]

const router = createRouter({
    history: createWebHistory(),
    routes: myRoutes
})

export default router
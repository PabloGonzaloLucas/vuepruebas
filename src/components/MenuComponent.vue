<template>
    <ul id="menu">
        <li>
            <router-link to='/lol'>LoL</router-link>
        </li>
        <li>
            <router-link to='/stormlight'>Stormlight</router-link>
        </li>
        <li>
            <router-link to='/mistborn'>mistborn</router-link>
        </li>
    </ul>    
</template>

<script>
export default {
    name: "MenuComponent"
}
</script>

<style>
    @import '../assets/css/menu.css';
</style>
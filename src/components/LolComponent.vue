<template>
    <div>
        <h1>LolComponent</h1>
        <h2>{{nombre}}</h2>
        <h2>Equipo: {{equipo}}</h2>
        <img src="../assets/images/faker_lol_campeon.jpg" alt="faker">
    </div>
</template>

<script>
export default {
    name: "LolComponent",
    data() {
        return {
            nombre: "Faker",
            equipo: "T1"
        }
    }  
}
</script>

<style>
    h2{
        color: red
    }
</style>
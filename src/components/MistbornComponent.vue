<template>
    <div>
        <h1>Mistborn</h1>
        <h2>{{personaje}}</h2>
        <h2>Tipo de alomante: {{tipoAlomante}}</h2>
        <img src="../assets/images/Cognitive_Shadow_Kelsier.jpg" alt="">
    </div>
</template>

<script>
export default {
    name: "MistbornComponent",
    data(){
        return{
            personaje: "Kelsier",
            tipoAlomante: "Nacido de la bruma"
        }
    }
}
</script>

<style>

</style>
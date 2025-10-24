<template>
    <div>
        <h1>Stormlight</h1>
        <h2>{{personaje}}</h2>
        <h2>Orden: {{ordenRadiante}}</h2>
        <img src="../assets/images/kaladin.jpg" alt="">
    </div>
</template>

<script>
export default {
    name: "StormlightComponent",
    data(){
        return{
            personaje: "Kaladin",
            ordenRadiante: "Corredor del Viento"
        }
    }
}
</script>

<style>

</style>
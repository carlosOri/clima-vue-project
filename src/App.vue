<script setup>
import Formulario from './components/Formulario.vue';
import useClima from './composables/useClima';
import Clima from './components/Clima.vue';
import Spinner from './components/Spinner.vue';
import Alerta from './components/Alerta.vue';

const { obtenerClima, climaState, mostrarSpinner, error } = useClima();
</script>

<template>
  <h1 class="titulo">Buscador de clima</h1>
  <div class="contenedor buscador-clima">
    <Formulario @obtener-clima="obtenerClima" />
    <Alerta v-if="error">
      {{ error }}
    </Alerta>
    <Spinner v-if="mostrarSpinner"/>
    <Clima
     v-if="climaState.temp !== undefined" :clima="climaState"
     :error="error" />
  </div>
</template>

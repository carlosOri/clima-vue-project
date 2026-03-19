<script setup>
import { reactive, ref, watch } from 'vue';
import Alerta from './Alerta.vue';

const emits = defineEmits(['obtener-clima']);

const paises = [
    { codigo: 'US', nombre: 'Estados Unidos' },
    { codigo: 'MX', nombre: 'México' },
    { codigo: 'AR', nombre: 'Argentina' },
    { codigo: 'CO', nombre: 'Colombia' },
    { codigo: 'CR', nombre: 'Costa Rica' },
    { codigo: 'ES', nombre: 'España' },
    { codigo: 'PE', nombre: 'Perú' }
]

const busqueda = reactive({
    ciudad: '',
    pais: ''
})

const error = ref('')

const consultarClima = () => {
    if (Object.values(busqueda).some(value => value.trim() === '')) {
        error.value = 'Todos los campos son obligatorios'
        return
    }

    error.value = '';
    emits('obtener-clima', {...busqueda} );
}
</script>

<template>
    <form @submit.prevent="consultarClima" novalidate class="formulario">
        <Alerta v-if="error">
            {{ error }}
        </Alerta>
        <div class="campo">
            <label for="ciudad">Ciudad:</label>
            <input id="ciudad" type="text" placeholder="Ciudad" v-model="busqueda.ciudad">
        </div>
        <div class="campo">
            <label for="pais">Pais:</label>
            <select id="pais" v-model="busqueda.pais">
                <option value="">-- Seleccione un país --</option>
                <option v-for="pais in paises" :key="pais.codigo" :value="pais.codigo">{{ pais.nombre }}</option>
            </select>
        </div>
        <input type="submit" value="Consultar Clima" />
    </form>
</template>

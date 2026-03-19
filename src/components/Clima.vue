<script setup>
const props = defineProps({
    clima: {
        type: Object,
        required: true
    },
    error: {
        type: String,
        required: true
    }
})
</script>

<template>
    <div class="resultado">
        <div>
            <h2>Clima de:</h2>
            <p class="actual">{{ clima.temp }}</p>
            <div class="temperaturas">
                <p>Min: <span>&deg;C</span>{{ clima.temp_min }}</p>
                <p>Max: <span>&deg;C</span>{{ clima.temp_max }}</p>
                <p>Humedad: {{ clima.humidity }}<span>%</span></p>
            </div>
        </div>
       
    </div>
</template>

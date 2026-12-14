<script setup>
import { ref } from 'vue'
import './style.css'
import cycle from './components/cycle.vue'
import line_equation from './components/line_equation.vue'
import quad_equation from './components/quad_equation.vue'
import trans from './components/trans.vue'

const active_step = ref(0)
</script>

<template>
  <div>
    <h1>Выберите действие</h1>

    <button class="button1" @click="active_step = 1">Линейное уравнение</button>
    <button class="button1" @click="active_step = 2">Квадратное уравнение</button>
    <button class="button1" @click="active_step = 3">Цикл</button>
    <button class="button1" @click="active_step = 4">Перевод систем счисления</button>

    <div v-if="active_step === 0"></div>

    <div v-else-if="active_step === 1">
      <line_equation />
    </div>
    <div v-else-if="active_step === 2">
      <quad_equation />
    </div>
    <div v-else-if="active_step === 3">
      <cycle />
    </div>
    <div v-else-if="active_step === 4">
      <trans />
    </div>
  </div>
</template>
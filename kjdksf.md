<script setup>
import { reactive, ref } from 'vue';

const inpVal = ref([])
</script>

<template>

<button @click="inpVal=''">Кнопка-</button>

<input type="radio" v-model="inpVal" value="Вася">
<input type="radio" v-model="inpVal" value="Петя">
<input type="radio" v-model="inpVal" value="Гой">

<div>{{ inpVal }}</div>

</template>

<style scoped>
  h1, p {
    color: #42b983;
  }
  </style>
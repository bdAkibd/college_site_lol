<script setup>
import { ref } from 'vue'

const nInput = ref('')
const errorN = ref('')
const answer = ref('')
const inputN = ref(null)

function getFieldError(el) {
  if (!el) {
    return ''
  }

  el.checkValidity()

  if (el.validity.valueMissing) {
    return 'Ошибка: введите целое положительное число больше 0'
  }

  if (el.validity.patternMismatch) {
    return 'Ошибка: разрешены только целые положительные числа больше 0 (например, 12)'
  }

  return ''
}

function calcFactors() {
  answer.value = ''
  errorN.value = getFieldError(inputN.value)

  if (errorN.value !== '') {
    return
  }

  const n = Number(nInput.value)

  if (!Number.isSafeInteger(n)) {
    errorN.value = 'Ультра кор пентиум 2 ядра 2 гига не потянут такие вычисления, максимум 9007199254740991.'
    return
  }

  if (n === 1) {
    answer.value = 'Простые множители: нет (1 не имеет простых множителей)'
    return
  }

  let current = n
  let res = ''

  for (let d = 2; d * d <= current; d++) {
    while (current % d === 0) {
      if (res === '') {
        res = '' + d
      } else {
        res += ', ' + d
      }
      current = current / d
    }
  }

  if (current > 1) {
    if (res === '') {
      res = '' + current
    } else {
      res += ', ' + current
    }
  }

  answer.value = 'Простые множители: ' + res
}
</script>

<template>
  <div class="card">
    <h2>Разложение на простые множители</h2>

    <form @submit.prevent="calcFactors" novalidate>
      <div class="form-row">
        <label class="label" for="cycle-n">Число:</label>
        <input
          id="cycle-n"
          ref="inputN"
          class="input"
          type="text"
          required
          pattern="[1-9][0-9]*"
          v-model="nInput"
        />
        <p v-if="errorN !== ''" class="result error">{{ errorN }}</p>
      </div>

      <button class="button1" type="submit">Найти множители</button>
    </form>

    <p v-if="answer !== ''" class="result">{{ answer }}</p>
  </div>
</template>
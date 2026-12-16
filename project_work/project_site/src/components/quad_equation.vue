<script setup>
import { ref } from 'vue'

const a = ref('')
const b = ref('')
const c = ref('')

const errorA = ref('')
const errorB = ref('')
const errorC = ref('')

const answer = ref('')

const inputA = ref(null)
const inputB = ref(null)
const inputC = ref(null)

function getFieldError(el, name) {
  if (!el) {
    return ''
  }

  el.checkValidity()

  if (el.validity.valueMissing) {
    return `Ошибка: не заполнено поле ${name}`
  }

  if (el.validity.patternMismatch) {
    return `Ошибка: в поле ${name} нужно ввести целое число (например, -5 или 12)`
  }

  return ''
}

function solve() {
  answer.value = ''

  errorA.value = getFieldError(inputA.value, 'a')
  errorB.value = getFieldError(inputB.value, 'b')
  errorC.value = getFieldError(inputC.value, 'c')

  if (errorA.value !== '' || errorB.value !== '' || errorC.value !== '') {
    return
  }

  const numA = Number(a.value)
  const numB = Number(b.value)
  const numC = Number(c.value)

  if (numA === 0) {
    if (numB === 0) {
      if (numC === 0) {
        answer.value = 'Бесконечно много решений'
      } else {
        answer.value = 'Решений нет'
      }
    } else {
      const x = -numC / numB
      answer.value = 'x = ' + x
    }
    return
  }

  const d = numB * numB - 4 * numA * numC

  if (d < 0) {
    answer.value = 'Действительных корней нет (D < 0)'
  } else if (d === 0) {
    const x = -numB / (2 * numA)
    answer.value = 'x = ' + x
  } else {
    const x1 = (-numB - Math.sqrt(d)) / (2 * numA)
    const x2 = (-numB + Math.sqrt(d)) / (2 * numA)
    answer.value = 'x1 = ' + x1 + ', x2 = ' + x2
  }
}
</script>

<template>
  <div class="card">
    <h2>Квадратное уравнение (ax^2 + bx + c = 0)</h2>

    <form @submit.prevent="solve" novalidate>
      <div class="form-row">
        <label class="label" for="quad-a">a:</label>
        <input
          id="quad-a"
          ref="inputA"
          class="input"
          type="text"
          required
          pattern="-?[0-9]+"
          v-model="a"
        />
        <p v-if="errorA !== ''" class="result error">{{ errorA }}</p>
      </div>

      <div class="form-row">
        <label class="label" for="quad-b">b:</label>
        <input
          id="quad-b"
          ref="inputB"
          class="input"
          type="text"
          required
          pattern="-?[0-9]+"
          v-model="b"
        />
        <p v-if="errorB !== ''" class="result error">{{ errorB }}</p>
      </div>

      <div class="form-row">
        <label class="label" for="quad-c">c:</label>
        <input
          id="quad-c"
          ref="inputC"
          class="input"
          type="text"
          required
          pattern="-?[0-9]+"
          v-model="c"
        />
        <p v-if="errorC !== ''" class="result error">{{ errorC }}</p>
      </div>

      <button class="button1" type="submit">Решить</button>
    </form>

    <p v-if="answer !== ''" class="result">{{ answer }}</p>
  </div>
</template>
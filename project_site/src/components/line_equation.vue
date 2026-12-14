<script setup>
import { ref } from 'vue'

const a = ref('')
const b = ref('')

const errorA = ref('')
const errorB = ref('')

const answer = ref('')

const inputA = ref(null)
const inputB = ref(null)

function getFieldError(el, name) {
  if (!el) {
    return ''
  }

  // Запускает встроенную проверку HTML-атрибутов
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

  // Проверяем оба поля независимо, чтобы ошибки показались под каждым из них
  errorA.value = getFieldError(inputA.value, 'a')
  errorB.value = getFieldError(inputB.value, 'b')

  if (errorA.value !== '' || errorB.value !== '') {
     return
    }

  const numA = Number(a.value)
  const numB = Number(b.value)

  if (numA === 0) {
    if (numB === 0) {
      answer.value = 'Бесконечно много решений'
    } else {
      answer.value = 'Решений нет'
    }
    return
  }

  const x = -numB / numA
  answer.value = 'x = ' + x
}
</script>

<template>
  <div class="card">
    <h2>Линейное уравнение (ax + b = 0)</h2>

    <form @submit.prevent="solve" novalidate>
      <div class="form-row">
        <label class="label" for="line-a">a:</label>
        <input
          id="line-a"
          ref="inputA"
          class="input"
          type="text"
          required
          pattern="-?[0-9]+"
          v-model="a"
        />
        <p v-if="errorA !== ''">{{ errorA }}</p>
      </div>

      <div class="form-row">
        <label class="label" for="line-b">b:</label>
        <input
          id="line-b"
          ref="inputB"
          class="input"
          type="text"
          required
          pattern="-?[0-9]+"
          v-model="b"
        />
        <p v-if="errorB !== ''">{{ errorB }}</p>
      </div>

      <button class="button1" type="submit">Решить</button>
    </form>

    <p v-if="answer !== ''">{{ answer }}</p>
  </div>
</template>
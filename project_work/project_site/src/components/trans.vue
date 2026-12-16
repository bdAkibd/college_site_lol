<script setup>
import { ref } from 'vue'

const numStr = ref('')
const fromSys = ref('2')
const toSys = ref('3')

const errorNum = ref('')
const errorFrom = ref('')
const errorTo = ref('')
const answer = ref('')

const inputNum = ref(null)
const selectFrom = ref(null)
const selectTo = ref(null)

function getFieldError(el, missingText, patternText) {
  if (!el) {
    return ''
  }

  el.checkValidity()

  if (el.validity.valueMissing) {
    return missingText
  }

  if (el.validity.patternMismatch) {
    return patternText
  }

  return ''
}

function checkDigitsForBase(str, base) {
  const alphabet = '0123456789ABCDEF'
  const allowed = alphabet.slice(0, base)

  if (str.length === 0) {
    return false
  }

  for (let i = 0; i < str.length; i++) {
    if (allowed.indexOf(str[i]) === -1) {
      return false
    }
  }

  return true
}

function convert() {
  answer.value = ''

  errorNum.value = getFieldError(
    inputNum.value,
    'Ошибка: введите целое число',
    'Ошибка: число должно быть целым (допускается минус в начале и цифры/буквы A-F)'
  )
  errorFrom.value = getFieldError(
    selectFrom.value,
    'Ошибка: выберите исходную систему счисления',
    'Ошибка: некорректная исходная система счисления'
  )
  errorTo.value = getFieldError(
    selectTo.value,
    'Ошибка: выберите целевую систему счисления',
    'Ошибка: некорректная целевая система счисления'
  )

  if (errorNum.value !== '' || errorFrom.value !== '' || errorTo.value !== '') {
    return
  }

  const raw = numStr.value.trim().toUpperCase()
  const baseFrom = Number(fromSys.value)
  const baseTo = Number(toSys.value)

  let isNeg = false
  let body = raw

  if (raw[0] === '-') {
    isNeg = true
    body = raw.slice(1)
  }

  if (!checkDigitsForBase(body, baseFrom)) {
    errorNum.value = `Ошибка: число «${raw}» не подходит для системы счисления с основанием ${baseFrom}`
    return
  }

  const dec = parseInt(body, baseFrom)

  if (isNaN(dec)) {
    errorNum.value = 'Ошибка: не удалось перевести число'
    return
  }

  if (!Number.isSafeInteger(dec)) {
    errorNum.value = 'Ультра кор пентиум 2 ядра 2 гига не потянут такие вычисления, максимум 9007199254740991'
    return
  }

  if (dec === 0) {
    answer.value = 'Результат: 0'
    return
  }

  let res = dec.toString(baseTo).toUpperCase()
  if (isNeg) {
    res = '-' + res
  }

  answer.value = 'Результат: ' + res
}
</script>

<template>
  <div class="card">
    <h2>Перевод систем счисления</h2>

    <form @submit.prevent="convert" novalidate>
      <div class="form-row">
        <label class="label" for="trans-num">Число:</label>
        <input
          id="trans-num"
          ref="inputNum"
          class="input"
          type="text"
          required
          pattern="-?[0-9A-Fa-f]+"
          v-model="numStr"
        />
        <p v-if="errorNum !== ''" class="result error">{{ errorNum }}</p>
      </div>

      <div class="form-row">
        <label class="label" for="from-base">Из системы:</label>
        <select id="from-base" ref="selectFrom" class="select" required v-model="fromSys">
          <option value="2">2 (двоичная)</option>
          <option value="3">3 (троичная)</option>
          <option value="8">8 (восьмеричная)</option>
          <option value="10">10 (десятичная)</option>
          <option value="16">16 (шестнадцатеричная)</option>
        </select>
        <p v-if="errorFrom !== ''" class="result error">{{ errorFrom }}</p>
      </div>

      <div class="form-row">
        <label class="label" for="to-base">В систему:</label>
        <select id="to-base" ref="selectTo" class="select" required v-model="toSys">
          <option value="2">2 (двоичная)</option>
          <option value="3">3 (троичная)</option>
          <option value="8">8 (восьмеричная)</option>
          <option value="10">10 (десятичная)</option>
          <option value="16">16 (шестнадцатеричная)</option>
        </select>
        <p v-if="errorTo !== ''" class="result error">{{ errorTo }}</p>
      </div>

      <button class="button1" type="submit">Перевести</button>
    </form>

    <p v-if="answer !== ''" class="result">{{ answer }}</p>
  </div>
</template>
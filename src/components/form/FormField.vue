<script setup lang="ts">
import { ref, useId, watch } from 'vue'
import AppIcon from '@/components/AppIcon.vue'

interface Props {
  type?: 'text' | 'password' | 'select'
  options?: string[]
  placeholder?: string
  valid?: boolean
  spanned?: boolean
}

withDefaults(defineProps<Props>(), {
  type: 'text',
  options: () => [],
  placeholder: '',
})

const model = defineModel<string>({ default: '' })

const id = useId()

const localValue = ref(model.value)
const isHiddenPassword = ref(true)

watch(model, (val) => {
  localValue.value = val
})

const handleChange = () => {
  model.value = localValue.value
}

const handlePassVisible = () => (isHiddenPassword.value = !isHiddenPassword.value)
</script>

<template>
  <td class="form-field pb-1" v-bind="{ ...(spanned ? { colspan: 2 } : {}) }">
    <select
      v-model="model"
      class="form-select"
      :class="!valid && 'form-input_error'"
      v-if="type === 'select'"
      :id
    >
      <option v-for="(value, i) in options" :key="`${value}-${i}`" :value>
        {{ value }}
      </option>
    </select>
    <div v-else-if="type === 'password'" class="form-password">
      <input
        :id
        :placeholder
        :type="isHiddenPassword ? 'password' : 'text'"
        v-model="localValue"
        @change="handleChange"
        class="form-input"
        :class="!valid && 'form-input_error'"
      />
      <AppIcon
        v-show="isHiddenPassword"
        class="password-toggle"
        name="eye-closed"
        @click="handlePassVisible"
      />
      <AppIcon
        v-show="!isHiddenPassword"
        class="password-toggle"
        name="eye"
        @click="handlePassVisible"
      />
    </div>
    <input
      v-else
      class="form-input"
      :class="!valid && 'form-input_error'"
      :id
      :placeholder
      v-model="localValue"
      @change="handleChange"
    />
  </td>
</template>

<style scoped>
@import 'tailwindcss';

.form-input,
.form-select {
  @apply w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-gray-50 text-gray-800 transition-colors duration-200;
}

.form-input:focus,
.form-select:focus {
  @apply outline-none border-blue-500 bg-white;
}

.form-input_error {
  @apply border-red-600 bg-red-50;
}

.form-input:disabled,
.form-select:disabled {
  @apply bg-gray-200 text-gray-500 cursor-not-allowed;
}

.form-password {
  @apply relative flex items-center w-full;
}

.password-toggle {
  @apply absolute right-2 w-6 h-auto cursor-pointer opacity-70 transition-opacity duration-200;
}

.password-toggle:hover {
  @apply opacity-100;
}
</style>

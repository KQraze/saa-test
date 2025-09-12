<script setup lang="ts">
import { ref, useId } from 'vue'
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

const isHiddenPassword = ref(true)
const handlePassVisible = () => (isHiddenPassword.value = !isHiddenPassword.value)
</script>

<template>
  <td class="form-field pb-1" v-bind="{ ...(spanned ? { colspan: 2 } : {}) }">
    <select v-model="model" class="form-select" :class="!valid && 'form-input_error'" v-if="type === 'select'" :id>
      <option v-for="(value, i) in options" :key="`${value}-${i}`" :value>{{ value }}</option>
    </select>

    <div v-else-if="type === 'password'" class="form-password">
      <input
        :id
        :placeholder
        :type="isHiddenPassword ? 'password' : 'text'"
        v-model="model"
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

    <input class="form-input" :class="!valid && 'form-input_error'" v-else :id :placeholder v-model="model" />
  </td>
</template>

<style scoped>
.form-input,
.form-select {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1px solid #ddd;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  background-color: #f9f9f9;
  transition: border-color 0.2s;
  color: #333;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #007bff;
  background-color: white;
}

.form-input_error {
  border-color: #dc3545 !important;
  background-color: #fff5f5;
}

.form-input:disabled,
.form-select:disabled {
  background-color: #e9ecef;
  color: #6c757d;
  cursor: not-allowed;
}

.form-password {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
}

.password-toggle {
  position: absolute;
  width: 24px;
  height: auto;
  right: 0.5rem;
  background: none;
  border: none;
  cursor: pointer;
  opacity: 0.7;
  transition: opacity 0.2s;
}

.password-toggle:hover {
  opacity: 1;
}

.password-hidden {
  opacity: 0.3;
}
</style>

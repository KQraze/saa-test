<script setup lang="ts"></script>

<template>
  <div class="hint">
    <div class="hint__icon">&quest;</div>
    <div class="hint__text">
      Для указания нескольких меток для одной пары логин/пароль используйте
      разделитель ;
    </div>
  </div>
</template>

<style scoped>
.hint {
  display: flex;
  align-items: center;
  background-color: #e3f2fd;
  border-radius: 0.5rem;
  padding: 0.75rem 1rem;
  margin-bottom: 1.25rem;
  gap: 0.75rem;
}

.hint__icon {
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background-color: #2196f3;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.875rem;
  font-weight: bold;
}

.hint__text {
  color: #1976d2;
  font-size: 0.875rem;
}

</style>

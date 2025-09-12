<script setup lang="ts">

</script>

<template>
  <header class="header">
    <h1 class="header__title">Учетные записи</h1>
    <button
      @click="() => console.log('clicked')"
      type="button"
      class="button header__button"
      title="Добавить учетную запись"
    >
      &plus;
    </button>
  </header>
</template>

<style scoped>
.header {
  display: flex;
  align-items: center;
  padding: 1.25rem;
  gap: 1rem;
}

.header__button {
  width: 2.5rem;
  height: 2.5rem;
  font-size: 1.5rem;
}
</style>

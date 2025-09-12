<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
import AppHint from '@/components/AppHint.vue'
import AccountItem from '@/components/account/AccountItem.vue'
import { useAccountStore } from '@/stores'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import type { Account } from '@/types'

const { accounts, bufferAccounts } = storeToRefs(useAccountStore())
const { addAccount, updateAccount, isBufferedAccount, removeBufferAccount, removeAccount } = useAccountStore()

const allAccounts = computed(() => [...accounts.value, ...bufferAccounts.value])

const handleUpdateAccount = (data: Account) => {
  if (isBufferedAccount(data.id)) addAccount(data)
  else updateAccount(data.id, data)
}

const handleDeleteAccount = (id: string) => {
  if (isBufferedAccount(id)) removeBufferAccount(id)
  else removeAccount(id)
}
</script>

<template>
  <div class="app-wrapper">
    <AppHeader />
    <main>
      <AppHint />
      <table class="table">
        <thead class="table-head">
          <tr>
            <th class="table-head__item">Метки</th>
            <th class="table-head__item">Тип записи</th>
            <th class="table-head__item">Логин</th>
            <th class="table-head__item">Пароль</th>
            <th class="table-head__item"></th>
          </tr>
        </thead>
        <tbody>
          <AccountItem
            v-for="item in allAccounts"
            :key="item.id"
            :item
            @update="handleUpdateAccount"
            @delete="() => handleDeleteAccount(item.id)"
          />
        </tbody>
      </table>
    </main>
  </div>
</template>

<style>
.table {
  width: 100%;
  flex-direction: column;
}

.table-head__item {
  text-align: left;
  padding-bottom: 0.3rem;
  font-size: 0.875rem;
  font-weight: 500;
}

.table-head__item:not(:last-child) {
  padding-right: 1rem;
}
</style>

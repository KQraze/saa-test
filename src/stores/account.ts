import { defineStore } from 'pinia'
import { type Account, type AccountLabel, RecordType } from '@/types'
import { useLocalStorageRef } from '@/composables'
import { computed, ref } from 'vue'

const getAccountBlank = (): Account => ({
  id: new Date().getTime().toString(),
  labels: [],
  recordType: RecordType.LOCAL,
  login: '',
  password: '',
})

export const useAccountStore = defineStore('accounts', () => {
  const accounts = useLocalStorageRef<Account[]>('accounts', { parsed: true, initialValue: [] })

  const bufferAccounts = ref<Account[]>([getAccountBlank()])

  const addAccount = (account: Account) => {
    accounts.value = [...accounts.value, account]
  }

  const removeAccount = (id: string) => {
    accounts.value = accounts.value.filter((account) => account.id !== id)
  }

  const updateAccount = (id: string, data: Partial<Omit<Account, 'id'>>) => {
    if (!validateAccount(data)) return

    accounts.value = accounts.value.map((account) =>
      account.id === id
        ? {
            ...account,
            password: data.recordType === RecordType.LDAP ? null : account.password,
            ...data,
          }
        : account,
    )
  }

  const validateAccount = (account: Partial<Account>) => {
    return Object.entries(account).some(([key, value]) => {
      switch (key as keyof Account) {
        case 'labels':
          return labelsStringify(value as AccountLabel[]).length <= 50
        case 'login': {
          value = value as string
          return !value.trim() || value.length > 100
        }
        case 'password': {
          value = value as string
          return account.recordType !== 'LDAP' && (!value.trim() || value.length > 100)
        }
        default:
          return true
      }
    })
  }

  const labelsStringify = (labels: AccountLabel[]) => labels.map((label) => label.text).join('; ')
  const labelsParse = (labels: string) =>
    labels
      .split('; ')
      .map((label) => label.trim())
      .filter((label) => label.length > 0)
      .map((label) => ({ text: label }))

  return {
    accounts: computed(() => accounts.value),
    bufferAccounts,
    getAccountBlank,
    addAccount,
    removeAccount,
    updateAccount,
    validateAccount,
    labelsStringify,
    labelsParse,
  }
})

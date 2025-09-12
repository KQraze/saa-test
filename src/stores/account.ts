import { defineStore } from 'pinia'
import { type Account, type AccountLabel, RecordType } from '@/types'
import { useLocalStorageRef } from '@/composables'
import { computed, ref } from 'vue'

const getAccountBlank = (): Account => ({
  id: Date.now().toString(),
  labels: [],
  recordType: RecordType.LOCAL,
  login: '',
  password: '',
})

export const useAccountStore = defineStore('accounts', () => {
  const accounts = useLocalStorageRef<Account[]>('accounts', { parsed: true, initialValue: [] })

  const bufferAccounts = ref<Account[]>([])

  const isBufferedAccount = (id: string) => bufferAccounts.value.some((item) => item.id === id)

  const addBufferAccount = () => bufferAccounts.value.push(getAccountBlank())

  const removeBufferAccount = (id: string) =>
    (bufferAccounts.value = bufferAccounts.value.filter((item) => item.id !== id))

  const addAccount = (account: Account) => {
    removeBufferAccount(account.id)
    accounts.value = [...accounts.value, account]
  }

  const removeAccount = (id: string) => {
    accounts.value = accounts.value.filter((account) => account.id !== id)
  }

  const updateAccount = (id: string, data: Partial<Omit<Account, 'id'>>) => {
    accounts.value = accounts.value.map((account) =>
      account.id === id
        ? {
            ...account,
            ...data,
          }
        : account,
    )
  }

  const validateAccount = (
    account: Partial<Omit<Account, 'id'>>,
  ): Record<keyof Omit<Account, 'id'>, boolean> => {
    return Object.entries(account).reduce(
      (acc, [key, value]) => {
        switch (key as keyof Account) {
          case 'labels':
            acc.labels = labelsStringify(value as AccountLabel[]).length <= 50
            break
          case 'login':
            value = value as string
            acc.login = Boolean(value.trim() && value.trim().length <= 100)
            break
          case 'password':
            value = String(value ?? '')
            if (
              account.recordType === RecordType.LOCAL &&
              value.trim() &&
              value.trim().length <= 100
            )
              acc.password = true
            else acc.password = account.recordType === RecordType.LDAP
            break
          default:
            acc[key as keyof Account] = true
        }

        return acc
      },
      {} as Record<keyof Partial<Account>, boolean>,
    )
  }

  const labelsStringify = (labels: AccountLabel[]) => labels.map((label) => label.text).join('; ')
  const labelsParse = (labels: string) =>
    labels
      .split(';')
      .map((label) => label.trim())
      .filter((label) => label.length > 0)
      .map((label) => ({ text: label }))

  return {
    accounts: computed(() => accounts.value),
    bufferAccounts,
    isBufferedAccount,
    removeBufferAccount,
    addBufferAccount,
    addAccount,
    removeAccount,
    updateAccount,
    validateAccount,
    labelsStringify,
    labelsParse,
  }
})

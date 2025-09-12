<script setup lang="ts">
import { FormField } from '@/components/form'
import AppIcon from '@/components/AppIcon.vue'
import { type Account, type EditableAccount, RecordType } from '@/types'
import { computed, reactive, watch } from 'vue'
import { useAccountStore } from '@/stores'

const props = defineProps<{ item: Account }>()

const emit = defineEmits<{
  (e: 'update', data: Account): void
  (e: 'delete'): void
}>()

const { labelsStringify, validateAccount, labelsParse } = useAccountStore()

const editableFields = reactive<EditableAccount>({
  ...props.item,
  labels: labelsStringify(props.item.labels),
})

const validation = computed(() => {
  return validateAccount({
    ...editableFields,
    labels: labelsParse(editableFields.labels),
  })
})

watch(
  editableFields,
  (newValue) => {
    const account: Account = {
      ...newValue,
      labels: labelsParse(newValue.labels),
    }

    if (Object.values(validation.value).every(Boolean)) {
      emit('update', account)
    }
  },
  { deep: true },
)

watch(
  () => editableFields.recordType,
  (type) => {
    if (type === RecordType.LDAP) editableFields.password = null
  },
)
</script>

<template>
  <tr>
    <FormField class="w-1/3 pr-3" v-model="editableFields.labels" :valid="validation.labels" />
    <FormField
      class="w-1/5 pr-3"
      v-model="editableFields.recordType"
      type="select"
      :options="[RecordType.LOCAL, RecordType.LDAP]"
      :valid="validation.recordType"
    />
    <FormField
      :class="['pr-3', editableFields.recordType === RecordType.LOCAL ? 'w-1/4' : 'w-1/2']"
      v-model="editableFields.login"
      :spanned="editableFields.recordType === RecordType.LDAP"
      :valid="validation.login"
    />
    <FormField
      class="w-1/4 pr-3"
      v-if="editableFields.recordType === RecordType.LOCAL"
      v-model="editableFields.password as string"
      type="password"
      :valid="validation.password"
    />
    <td class="account__item">
      <AppIcon class="w-8 cursor-pointer" name="trash" @click="emit('delete')" />
    </td>
  </tr>
</template>

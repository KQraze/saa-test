<script setup lang="ts">
import { FormField } from '@/components/form'
import AppIcon from '@/components/AppIcon.vue'
import { type Account, type EditableAccount, RecordType } from '@/types'
import { reactive } from 'vue'
import { useAccountStore } from '@/stores'

const props = defineProps<{ item: Account }>()

const { labelsStringify } = useAccountStore()

const editableFields = reactive<EditableAccount>({
  ...props.item,
  labels: labelsStringify(props.item.labels),
})
</script>

<template>
  <tr>
    <FormField
      class="w-1/3 pr-3"
      v-model="editableFields.labels" />
    <FormField
      class="w-1/5 pr-3"
      v-model="editableFields.recordType"
      type="select"
      :options="[RecordType.LOCAL, RecordType.LDAP]"
    />
    <FormField
      :class="['pr-3', editableFields.recordType === RecordType.LOCAL ? 'w-1/4' : 'w-1/2']"
      v-model="editableFields.login"
      :spanned="editableFields.recordType === RecordType.LDAP"
    />
    <FormField
      class="w-1/4 pr-3"
      v-if="editableFields.recordType === RecordType.LOCAL"
      v-model="editableFields.password as string"
      type="password"
    />
    <td class="account__item">
      <AppIcon class="w-8 cursor-pointer" name="trash" />
    </td>
  </tr>
</template>

<style scoped>
.button {
  padding: 0.5rem 1rem;
}
</style>

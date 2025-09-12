export const enum RecordType {
  LDAP = 'LDAP',
  LOCAL = 'Локальная'
}

export interface AccountLabel {
  text: string
}

export interface Account {
  id: string
  labels: AccountLabel[];
  recordType: RecordType
  login: string
  password: string | null
}

export type EditableAccount = Omit<Account, 'labels'> & {
  labels: string;
}
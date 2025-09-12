import { customRef } from 'vue'

interface UseLocalStorageOptions<T> {
  parsed: boolean
  initialValue: T
}

export const useLocalStorageRef = <T>(
  name: string,
  options: UseLocalStorageOptions<T>,
) => {
  let innerValue = options.initialValue

  try {
    const value = localStorage.getItem(name)
    innerValue = value ? (options.parsed ? JSON.parse(value) : value) : options.initialValue
  } catch {
    innerValue = options?.initialValue
  }

  return customRef<T>((track, trigger) => ({
    get() {
      track()
      return innerValue
    },
    set(value: T) {
      innerValue = value
      localStorage.setItem(name, JSON.stringify(value))
      trigger()
    },
  }))
}

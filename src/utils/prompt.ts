import { isCancel, cancel } from '@clack/prompts'

/**
 * 守卫函数：检测用户是否按了 Ctrl+C
 * 若取消则打印提示并退出，否则返回类型安全的值
 */
export function handleCancel<T>(value: unknown): T {
  if (isCancel(value)) {
    cancel('操作已取消')
    process.exit(0)
  }
  return value as T
}

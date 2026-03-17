import { defineCommand } from 'citty'
import { intro, outro, text, select, confirm, spinner } from '@clack/prompts'
import { handleCancel } from '../utils/prompt.js'

export default defineCommand({
  meta: {
    name: 'init',
    description: '初始化一个新项目',
  },
  args: {
    name: {
      type: 'string',
      description: '项目名称（跳过交互式输入）',
    },
  },
  async run({ args }) {
    intro('base-cli — 初始化新项目')

    // 项目名：CLI 参数优先，否则进入交互
    const projectName = args.name
      ? args.name
      : handleCancel<string>(
          await text({
            message: '项目名称是什么？',
            placeholder: 'my-app',
            validate(value) {
              if (!value?.trim()) return '项目名称不能为空'
            },
          }),
        )

    // 模版类型选择
    const template = handleCancel<string>(
      await select({
        message: '选择模版类型',
        options: [
          { value: 'minimal', label: 'Minimal', hint: '最小化配置，快速起步' },
          { value: 'standard', label: 'Standard', hint: '标准配置，包含常用工具' },
          { value: 'full', label: 'Full', hint: '完整配置，包含所有功能' },
        ],
      }),
    )

    // 是否安装依赖
    const shouldInstall = handleCancel<boolean>(
      await confirm({
        message: '是否立即安装依赖？',
        initialValue: true,
      }),
    )

    // 模拟创建过程
    const s = spinner()
    s.start(`正在创建项目 "${projectName}"（模版: ${template}）`)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    s.message('正在写入配置文件...')
    await new Promise((resolve) => setTimeout(resolve, 500))

    if (shouldInstall) {
      s.message('正在安装依赖...')
      await new Promise((resolve) => setTimeout(resolve, 1000))
    }

    s.stop('项目创建完成！')

    outro(
      shouldInstall
        ? `cd ${projectName} 即可开始开发`
        : `cd ${projectName} 后运行 pnpm install 安装依赖`,
    )
  },
})

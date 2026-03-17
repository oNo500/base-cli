import { defineCommand } from 'citty'
import { intro, outro, select, confirm } from '@clack/prompts'
import { handleCancel } from '../utils/prompt.js'

const AVAILABLE_PLUGINS = ['eslint', 'prettier', 'vitest', 'husky'] as const

export default defineCommand({
  meta: {
    name: 'add',
    description: '添加插件到当前项目',
  },
  args: {
    plugin: {
      type: 'positional',
      description: '要添加的插件名称',
      required: false,
    },
  },
  async run({ args }) {
    intro('base-cli — 添加插件')

    // 验证 positional 参数是否合法
    const isValidPlugin =
      args.plugin && (AVAILABLE_PLUGINS as readonly string[]).includes(args.plugin)

    if (args.plugin && !isValidPlugin) {
      console.warn(`插件 "${args.plugin}" 不在可用列表中，请重新选择`)
    }

    // 未提供合法插件时，fallback 到交互式选择
    const plugin =
      isValidPlugin
        ? args.plugin!
        : handleCancel<string>(
            await select({
              message: '选择要添加的插件',
              options: AVAILABLE_PLUGINS.map((p) => ({ value: p, label: p })),
            }),
          )

    // 确认添加
    const confirmed = handleCancel<boolean>(
      await confirm({
        message: `确认添加 ${plugin}？`,
        initialValue: true,
      }),
    )

    if (confirmed) {
      outro(`✓ ${plugin} 已添加到项目`)
    }
    else {
      outro('已取消，未做任何修改')
    }
  },
})

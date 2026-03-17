import { defineCommand, runMain } from 'citty'
import init from './commands/init.js'
import add from './commands/add.js'

const main = defineCommand({
  meta: {
    name: 'base-cli',
    version: '1.0.0',
    description: '交互式 CLI 启动模版（Citty + @clack/prompts）',
  },
  subCommands: {
    init,
    add,
  },
  run({ args }) {
    if (!args._.length) {
      console.log('使用 --help 查看可用命令')
    }
  },
})

runMain(main)

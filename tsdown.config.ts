import { defineConfig } from 'tsdown'

export default defineConfig({
  dts: true,
  exports: true,
  platform: 'node',
  banner: {
    js: '#!/usr/bin/env node',
  },
})

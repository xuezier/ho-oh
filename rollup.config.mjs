import commonjs from '@rollup/plugin-commonjs';
import json from 'rollup-plugin-json';
import typescript from 'rollup-plugin-typescript2';

export default [
      {
        input: 'src/bin/ho-on.ts',
        output: {
          dir: 'dist',
          format: 'cjs',
          preserveModules: true,
          preserveModulesRoot: 'src'
        },
        plugins: 
        [
          json(),
          commonjs(), // 将 CommonJS 模块转换为 ES2015 供 Rollup 处理
          typescript(), // 解析 TypeScript
        ],
      },
      {
        input: 'src/bin/ho-oh-start.ts',
        output: {
          dir: 'dist',
          format: 'cjs',
          preserveModules: true,
          preserveModulesRoot: 'src'
        },
        plugins: 
        [
          json(),
          commonjs(),
          typescript(),
        ],
      },
      {
        input: 'src/index.ts',
        output: {
          dir: 'dist',
          format: 'cjs',
          preserveModules: true,
          preserveModulesRoot: 'src'
        },
        plugins: 
        [
          json(),
          commonjs(),
          typescript(),
        ],
      },
];
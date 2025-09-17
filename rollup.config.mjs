import del from 'rollup-plugin-delete';
import typescript from '@rollup/plugin-typescript';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import { terser } from 'rollup-plugin-terser';
import pkg from './package.json' assert { type: 'json' };

export default {
  input: 'src/index.ts',
  output: [
    {
      file: pkg.main, // dist/index.cjs.js
      format: 'cjs',
      sourcemap: true,
    },
    {
      file: pkg.module, // dist/index.esm.js
      format: 'es',
      sourcemap: true,
    },
    {
      file: pkg.browser, // dist/index.umd.js
      format: 'umd',
      name: 'GoogleDrivePickerPlus', // UMD 全局变量名
      sourcemap: true,
    },
  ],
  plugins: [
    del({ targets: 'dist/*' }),
    nodeResolve(),
    commonjs(),
    typescript({ tsconfig: './tsconfig.json' }),
    terser(),
  ],
};

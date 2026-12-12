import vue from 'rollup-plugin-vue'
import peerDepsExternal from 'rollup-plugin-peer-deps-external'

export default [
  // ESM build to be used with webpack/rollup.
  {
    input: 'src/main.js',
    output: {
      format: 'esm',
      file: 'dist/katcha-vue3.esm.js'
    },
    plugins: [
      vue(), peerDepsExternal()
    ]
  },
  // SSR build.
  {
    input: 'src/main.js',
    output: {
      format: 'cjs',
      file: 'dist/katcha-vue3.ssr.js'
    },
    plugins: [
      vue({ template: { optimizeSSR: true } }), peerDepsExternal()
    ]
  },
]
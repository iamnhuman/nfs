import {fileURLToPath} from 'node:url'
import {defineConfig} from 'vite'

const here=path=>fileURLToPath(new URL(path,import.meta.url))

// Keep the editor source small and the ready-to-open root index standalone.
export default defineConfig({
  root:here('./web'),
  publicDir:here('./public'),
  resolve:{alias:{'/src':here('./src')}},
  server:{fs:{allow:[here('./')]}},

  build:{
    outDir:here('./dist'),emptyOutDir:true,
    rollupOptions:{
      output:{
        // Keep Three.js independent of the frequently changed game modules.
        manualChunks(id) {
          if(id.endsWith('/three/build/three.core.js'))return 'three-core'
          if(id.endsWith('/three/build/three.module.js'))return 'three-renderer'
        }
      }
    }
  }
})

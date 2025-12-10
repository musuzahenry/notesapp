import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server:{
      proxy:{
        '/api':{
          //redirect all requests starting with /api/
          target:"http://127.0.0.1:8000/",
          changeOrigin:true, //needed for virtual hosting
          //
        }
      }
  }


})

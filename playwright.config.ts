import { defineConfig } from '@playwright/test'
export default defineConfig({
 testMatch:'**/*.spec.ts',workers:1,timeout:150000,
 use:{baseURL:'http://127.0.0.1:4173', launchOptions:{executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader']}},
 webServer:{command:'npm run preview -- --host 127.0.0.1 --strictPort',port:4173}
})

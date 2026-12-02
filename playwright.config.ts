import {defineConfig,devices} from '@playwright/test';
export default defineConfig({testDir:'./tests/e2e',timeout:15000,projects:[{name:'desktop',use:{...devices['Desktop Chrome'],baseURL:'http://localhost:3001'}},{name:'mobile',use:{...devices['Pixel 5'],baseURL:'http://localhost:3001'}}]});

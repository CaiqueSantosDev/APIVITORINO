import { defineConfig } from '@adonisjs/cors'

/**
 * Configuration options to tweak the CORS policy. The following
 * options are documented on the official documentation website.
 *
 * https://docs.adonisjs.com/guides/security/cors
 */

const corsConfig = defineConfig({
  enabled: true,
  origin: '*', // liberar para testes
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  headers: ['Content-Type', 'Authorization'],
  exposeHeaders: ['Authorization'],
  credentials: false,
})


export default corsConfig

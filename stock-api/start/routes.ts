/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import AuthController from '#controllers/auth_controller'

// Rota inicial (teste)
router.get('/', async () => {
  return {
    hello: 'world',
  }
})

// ROTAS DE AUTENTICAÇÃO
router.post('/signup', [AuthController, 'signup'])
router.post('/login', [AuthController, 'login'])

// ROTAS DA API DE PRODUTOS (PROTEGIDAS)
router.resource('products', '#controllers/products_controller')
  .middleware('*', ['auth'] as any)
  .apiOnly()


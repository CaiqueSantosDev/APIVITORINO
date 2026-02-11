import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import Hash from '@adonisjs/core/services/hash'

export default class AuthController {
  async signup({ request, response }: HttpContext) {
    const { email, password, fullName } = request.only(['email', 'password', 'fullName'])

    // Verifica se usuário já existe
    const userExists = await User.findBy('email', email)
    if (userExists) {
      return response.badRequest({ message: 'Este email já está cadastrado' })
    }

    // Validações básicas
    if (!email || !password || !fullName) {
      return response.badRequest({ message: 'Email, senha e nome são obrigatórios' })
    }

    if (password.length < 6) {
      return response.badRequest({ message: 'Senha deve ter no mínimo 6 caracteres' })
    }

    try {
      const user = await User.create({
        email,
        password,
        fullName,
      })

      const token = await User.accessTokens.create(user)

      return response.created({
        token: token.value!.release(),
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
        },
      })
    } catch (error) {
      return response.badRequest({ message: 'Erro ao criar usuário' })
    }
  }

  async login({ request, response }: HttpContext) {
    const { email, password } = request.only(['email', 'password'])

    const user = await User.findBy('email', email)

    if (!user) {
      return response.unauthorized({ message: 'Credenciais inválidas' })
    }

    const passwordValid = await Hash.verify(user.password, password)

    if (!passwordValid) {
      return response.unauthorized({ message: 'Credenciais inválidas' })
    }

    const token = await User.accessTokens.create(user)

    return {
      token: token.value!.release(),
      user: {
        id: user.id,
        email: user.email,
      },
    }
  }
}

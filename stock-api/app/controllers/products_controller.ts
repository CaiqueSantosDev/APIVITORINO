import type { HttpContext } from '@adonisjs/core/http'
import Product from '#models/product'

export default class ProductsController {
  // LISTAR TODOS
  async index() {
    return await Product.all()
  }

  // CRIAR
  async store({ request, response }: HttpContext) {
    const data = request.only(['name', 'price', 'quantity'])

    const product = await Product.create(data)

    return response.created(product)
  }

  // BUSCAR POR ID
  async show({ params, response }: HttpContext) {
    const product = await Product.find(params.id)

    if (!product) {
      return response.notFound({ message: 'Produto não encontrado' })
    }

    return product
  }

  // ATUALIZAR
  async update({ params, request, response }: HttpContext) {
    const product = await Product.find(params.id)

    if (!product) {
      return response.notFound({ message: 'Produto não encontrado' })
    }

    const data = request.only(['name', 'price', 'quantity'])
    product.merge(data)

    await product.save()

    return product
  }

  // DELETAR
  async destroy({ params, response }: HttpContext) {
    const product = await Product.find(params.id)

    if (!product) {
      return response.notFound({ message: 'Produto não encontrado' })
    }

    await product.delete()

    return response.noContent()
  }
}

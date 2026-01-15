import Category from '#models/category'
import { createCategoryValidator } from '#validators/category'
import type { HttpContext } from '@adonisjs/core/http'

export default class CategoriesController {
  async create({ request }: HttpContext) {
    const data = request.body()
    const payload = await createCategoryValidator.validate(data)

    const category = await Category.create(payload)

    return category
  }
}

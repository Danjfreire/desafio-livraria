import Author from '#models/author'
import { createAuthorValidator } from '#validators/author'
import type { HttpContext } from '@adonisjs/core/http'

export default class AuthorsController {
  async create({ request }: HttpContext) {
    const data = request.body()
    const payload = await createAuthorValidator.validate(data)

    const author = await Author.create(payload)

    return author
  }
}

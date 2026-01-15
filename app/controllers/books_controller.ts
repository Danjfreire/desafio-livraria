import Book from '#models/book'
import { createBookValidator } from '#validators/book'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'

export default class BooksController {
  async create({ request }: HttpContext) {
    const data = request.body()
    const payload = await createBookValidator.validate(data)

    const book = new Book()
    book.title = payload.title
    book.synopsis = payload.synopsis
    book.description = payload.description
    book.price = payload.price
    book.pageCount = payload.page_count
    book.isbn = payload.isbn
    book.publishedAt = DateTime.fromJSDate(payload.publish_date)
    book.authorId = payload.author_id
    book.categoryId = payload.category_id

    await book.save()

    return book
  }

  async findAll() {
    const books = await Book.query().select('id', 'title')

    return books
  }

  async findById({ params, response }: HttpContext) {
    const book = await Book.query().where('id', params.id).preload('author').preload('category')

    if (book.length === 0) {
      return response.status(404).json({ message: 'Book not found' })
    }

    return book[0]
  }
}

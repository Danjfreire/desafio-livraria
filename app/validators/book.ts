import vine from '@vinejs/vine'

export const createBookValidator = vine.compile(
  vine.object({
    title: vine.string().minLength(3).unique({ table: 'books', column: 'title' }),
    synopsis: vine.string().minLength(3).maxLength(500),
    description: vine.string().minLength(3),
    price: vine.number().min(20),
    page_count: vine.number().min(100),
    isbn: vine.string().minLength(1).unique({ table: 'books', column: 'isbn' }),
    publish_date: vine.date().afterOrEqual('today'),
    author_id: vine.number().exists({ table: 'authors', column: 'id' }),
    category_id: vine.number().exists({ table: 'categories', column: 'id' }),
  })
)

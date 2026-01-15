import vine from '@vinejs/vine'

export const createAuthorValidator = vine.compile(
  vine.object({
    email: vine.string().email().unique({ table: 'authors', column: 'email' }),
    name: vine.string().minLength(3),
    description: vine.string().maxLength(400),
  })
)

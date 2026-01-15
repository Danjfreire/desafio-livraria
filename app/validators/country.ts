import vine from '@vinejs/vine'

export const createCountryValidator = vine.compile(
  vine.object({
    name: vine.string().minLength(3).unique({ table: 'countries', column: 'name' }),
  })
)

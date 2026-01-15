import vine from '@vinejs/vine'

export const createStateValidator = vine.compile(
  vine.object({
    name: vine.string().minLength(3).unique({ table: 'states', column: 'name' }),
    country_id: vine.number().exists({ table: 'countries', column: 'id' }),
  })
)

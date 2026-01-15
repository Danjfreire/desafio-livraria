import vine from '@vinejs/vine'
import db from '@adonisjs/lucid/services/db'
import type { FieldContext } from '@vinejs/vine/types'
import { cpfOrCnpjRule } from './rules/document_rules.js'

async function stateBelongsToCountry(
  value: unknown,
  _options: Record<string, any>,
  field: FieldContext
) {
  if (typeof value !== 'number') {
    return
  }

  if (!field.isValid) {
    return
  }

  const parent = field.parent as Record<string, unknown>
  const countryId = parent['country_id']

  if (typeof countryId !== 'number') {
    return
  }

  const state = await db.from('states').where('id', value).where('country_id', countryId).first()

  if (!state) {
    field.report(
      'The {{ field }} does not belong to the selected country',
      'stateBelongsToCountry',
      field
    )
  }
}

const stateBelongsToCountryRule = vine.createRule(stateBelongsToCountry, { isAsync: true })

async function validatePurchaseTotal(
  value: unknown,
  _options: Record<string, any>,
  field: FieldContext
) {
  if (typeof value !== 'number') {
    return
  }

  if (!field.isValid) {
    return
  }

  const parent = field.parent as Record<string, any>
  const items = parent['items']

  if (!Array.isArray(items) || items.length === 0) {
    return
  }

  // Collect and validate all book ids to minimize DB queries
  const bookIds = items.map((item) => item?.book_id).filter((id) => typeof id === 'number')
  if (bookIds.length !== items.length) {
    return
  }

  // Fetch books from DB
  const booksInDb = await db.from('books').whereIn('id', bookIds).select('id', 'price')

  if (booksInDb.length !== items.length) {
    field.report('Some books are invalid or do not exist', 'invalidBooks', field)
    return
  }

  // Map book id to price
  const priceMap: Record<number, number> = {}
  for (const book of booksInDb) {
    priceMap[book.id] = Number(book.price)
  }

  // Calculate total
  let calculatedTotal = 0
  for (const item of items) {
    const bookId = item.book_id
    const quantity = Number(item.quantity)
    const bookPrice = priceMap[bookId]

    // Optionally, check if provided price matches db price
    if (typeof item.price === 'number' && Number(item.price) !== bookPrice) {
      field.report(
        `The price for book_id ${bookId} does not match the actual price`,
        'incorrectBookPrice',
        field
      )
      return
    }

    calculatedTotal += bookPrice * quantity
  }

  // Assuming total is in the same precision (use toFixed to avoid float issues)
  if (Number(calculatedTotal.toFixed(2)) !== Number(Number(value).toFixed(2))) {
    field.report(`The total does not match the sum of items prices`, 'invalidTotal', field)
  }
}

const validatePurchaseTotalRule = vine.createRule(validatePurchaseTotal, { isAsync: true })

export const createPurchaseValidator = vine.compile(
  vine.object({
    email: vine.string().email(),
    name: vine.string().minLength(3),
    last_name: vine.string().minLength(3),
    document: vine.string().minLength(11).use(cpfOrCnpjRule({})),
    phone: vine.string().minLength(11),
    cep: vine.string().minLength(8),
    adress: vine.string().minLength(3),
    address_complement: vine.string().minLength(3),
    city: vine.string().minLength(3),
    country_id: vine.number().exists({ table: 'countries', column: 'id' }),
    state_id: vine
      .number()
      .exists({ table: 'states', column: 'id' })
      .use(stateBelongsToCountryRule({})),
    total: vine.number().min(1).use(validatePurchaseTotalRule({})),
    items: vine.array(
      vine.object({
        book_id: vine.number().exists({ table: 'books', column: 'id' }),
        quantity: vine.number().min(1),
        price: vine.number().min(1),
      })
    ),
  })
)

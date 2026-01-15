import Purchase from '#models/purchase'
import { createPurchaseValidator } from '#validators/purchase'
import type { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'

export default class PurchasesController {
  async create({ request, response }: HttpContext) {
    const data = request.body()
    const payload = await createPurchaseValidator.validate(data)

    const purchase = await db.transaction(async (trx) => {
      const purchase = new Purchase()
      purchase.email = payload.email
      purchase.name = payload.name
      purchase.lastName = payload.last_name
      purchase.document = payload.document
      purchase.phone = payload.phone
      purchase.cep = payload.cep
      purchase.adress = payload.adress
      purchase.addressComplement = payload.address_complement
      purchase.city = payload.city
      purchase.countryId = payload.country_id
      purchase.stateId = payload.state_id ?? null
      purchase.total = payload.total

      purchase.useTransaction(trx)
      await purchase.save()

      for (const item of payload.items) {
        await purchase.related('books').attach({
          [item.book_id]: {
            quantity: item.quantity,
            price: item.price,
          },
        })
      }

      return purchase
    })

    response.status(201)
    return purchase
  }
}

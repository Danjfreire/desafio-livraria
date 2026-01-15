import Country from '#models/country'
import { createCountryValidator } from '#validators/country'
import type { HttpContext } from '@adonisjs/core/http'

export default class CountriesController {
  async create({ request }: HttpContext) {
    const data = request.body()
    const payload = await createCountryValidator.validate(data)

    const country = new Country()
    country.name = payload.name
    await country.save()

    return country
  }
}

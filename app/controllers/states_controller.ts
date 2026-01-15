import State from '#models/state'
import { createStateValidator } from '#validators/state'
import type { HttpContext } from '@adonisjs/core/http'

export default class StatesController {
  async create({ request }: HttpContext) {
    const data = request.body()
    const payload = await createStateValidator.validate(data)

    const state = new State()
    state.name = payload.name
    state.countryId = payload.country_id
    await state.save()

    return state
  }
}

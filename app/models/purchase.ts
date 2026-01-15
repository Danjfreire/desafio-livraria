import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column, hasMany, manyToMany } from '@adonisjs/lucid/orm'
import Country from './country.js'
import type { BelongsTo, HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'
import State from './state.js'
import Book from './book.js'

export default class Purchase extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column.dateTime({ autoCreate: true })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, serializeAs: null })
  declare updatedAt: DateTime

  @column()
  declare email: string

  @column()
  declare name: string

  @column()
  declare lastName: string

  @column()
  declare document: string

  @column()
  declare phone: string

  @column()
  declare cep: string

  @column()
  declare adress: string

  @column({ serializeAs: 'address_complement' })
  declare addressComplement: string

  @column()
  declare city: string

  @column({ serializeAs: 'country_id' })
  declare countryId: number

  @column({ serializeAs: 'state_id' })
  declare stateId: number | null

  @belongsTo(() => Country)
  declare country: BelongsTo<typeof Country>

  @belongsTo(() => State)
  declare state: BelongsTo<typeof State>

  @manyToMany(() => Book, {
    pivotTable: 'purchases_books',
    pivotColumns: ['quantity', 'price'],
    pivotTimestamps: true,
  })
  declare books: ManyToMany<typeof Book>

  @column()
  declare total: number
}

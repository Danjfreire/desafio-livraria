import { DateTime } from 'luxon'
import { BaseModel, belongsTo, column } from '@adonisjs/lucid/orm'
import Author from './author.js'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import Category from './category.js'

export default class Book extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column.dateTime({ autoCreate: true, serializeAs: null })
  declare createdAt: DateTime

  @column.dateTime({ autoCreate: true, autoUpdate: true, serializeAs: null })
  declare updatedAt: DateTime

  @column()
  declare title: string

  @column()
  declare synopsis: string

  @column()
  declare description: string

  @column()
  declare price: number

  @column({ serializeAs: 'page_count' })
  declare pageCount: number

  @column()
  declare isbn: string

  @column.dateTime({ serializeAs: 'publish_date' })
  declare publishedAt: DateTime

  @column({ serializeAs: 'author_id' })
  declare authorId: number

  @column({ serializeAs: 'category_id' })
  declare categoryId: number

  @belongsTo(() => Author)
  declare author: BelongsTo<typeof Author>

  @belongsTo(() => Category)
  declare category: BelongsTo<typeof Category>
}

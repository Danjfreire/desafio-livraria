import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'books'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.string('title').notNullable().unique()
      table.string('synopsis', 500).notNullable()
      table.string('description').notNullable()
      table.decimal('price', 10, 2).notNullable()
      table.integer('page_count').notNullable()
      table.string('isbn').notNullable().unique()
      table.date('published_at').notNullable()
      table.integer('author_id').notNullable().references('authors.id').onDelete('CASCADE')
      table.integer('category_id').notNullable().references('categories.id')
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}

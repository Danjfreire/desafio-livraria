import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'authors'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')

      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.string('email').notNullable().unique()
      table.string('name').notNullable()
      table.string('description', 400).notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}

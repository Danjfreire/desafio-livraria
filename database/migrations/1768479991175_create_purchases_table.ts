import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected purchasesTableName = 'purchases'
  protected purchasesBooksTableName = 'purchases_books'
  async up() {
    this.schema.createTable(this.purchasesTableName, (table) => {
      table.increments('id')

      table.timestamp('created_at')
      table.timestamp('updated_at')
      table.string('email').notNullable()
      table.string('name').notNullable()
      table.string('last_name').notNullable()
      table.string('document').notNullable()
      table.string('phone').notNullable()
      table.string('cep').notNullable()
      table.string('adress').notNullable()
      table.string('address_complement').notNullable()
      table.string('city').notNullable()
      table.integer('country_id').notNullable().references('countries.id').onDelete('CASCADE')
      table.integer('state_id').nullable().references('states.id').onDelete('CASCADE')
      table.decimal('total', 10, 2).notNullable()
    })

    this.schema.createTable(this.purchasesBooksTableName, (table) => {
      table.increments('id')
      table.timestamp('created_at')
      table.timestamp('updated_at')
      table
        .integer('purchase_id')
        .notNullable()
        .references(this.purchasesTableName + '.id')
        .onDelete('CASCADE')
      table.integer('book_id').notNullable().references('books.id').onDelete('CASCADE')
      table.integer('quantity').notNullable()
      table.decimal('price', 10, 2).notNullable()
      table.unique(['purchase_id', 'book_id'])
    })
  }

  async down() {
    this.schema.dropTable(this.purchasesTableName)
    this.schema.dropTable(this.purchasesBooksTableName)
  }
}

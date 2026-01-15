/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
const AuthorsController = () => import('#controllers/authors_controller')
const CategoriesController = () => import('#controllers/categories_controller')
const BooksController = () => import('#controllers/books_controller')
const CountriesController = () => import('#controllers/countries_controller')
const StatesController = () => import('#controllers/states_controller')
const PurchasesController = () => import('#controllers/purchases_controller')

// Author routes
router.post('authors', [AuthorsController, 'create'])

// Category routes
router.post('categories', [CategoriesController, 'create'])

// Book routes
router.post('books', [BooksController, 'create'])
router.get('books', [BooksController, 'findAll'])
router.get('books/:id', [BooksController, 'findById'])

// Country routes
router.post('countries', [CountriesController, 'create'])

// State routes
router.post('states', [StatesController, 'create'])

// Purchase routes
router.post('purchases', [PurchasesController, 'create'])

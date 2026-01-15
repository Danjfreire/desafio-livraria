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

router.post('authors', [AuthorsController, 'create'])
router.post('categories', [CategoriesController, 'create'])
router.post('books', [BooksController, 'create'])
router.get('books', [BooksController, 'findAll'])
router.get('books/:id', [BooksController, 'findById'])

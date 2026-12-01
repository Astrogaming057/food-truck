const router = require('express').Router()
const { fetchdb, ObjectId } = require('../../../dbconnect')

let collection = null
const menu = async () => {
    if (!collection) collection = await fetchdb('FoodTruck', 'Menu')
    return collection
}

// GET /api/v1/menu
router.get('/', async (request, response) => {
   const menu = await menu()
    response.send(await menu.find().toArray())
})

// GET /api/v1/menu/:id
router.get('/:id', async (request, response) => {
    const menu = await menu()
    const { id } = request.params
    // TODO: finish
})

// POST /api/v1/menu
// Body: { name, description, price, image }
router.post('/', async (request, response) => {
    const { name, description, price, image } = request.body
    const menu = await menu()
    // TODO: finish
})

module.exports = router

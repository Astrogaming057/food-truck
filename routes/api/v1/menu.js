const router = require('express').Router()
const { fetchdb, ObjectId } = require('../../../dbconnect')

let collection = null
const getMenu = async () => {
    if (!collection) collection = await fetchdb('FoodTruck', 'Menu')
    return collection
}

// GET /api/v1/menu
router.get('/', async (request, response) => {
   const menu = await getMenu()
    response.send(await menu.find().toArray())
})

// GET /api/v1/menu/:id
router.get('/:id', async (request, response) => {
    const menu = await getMenu()
    const { id } = request.params
    const menuItem = await menu.findOne({ _id: new ObjectId(id) })
    if (!menuItem) {
        response.status(404).send({ error: 'Menu item not found' })
    } else {
        response.send(menuItem)
    }
})

// POST /api/v1/menu
// Body: { name, description, price, image }
router.post('/', async (request, response) => {
    const { name, description, price, image } = request.body
    const menu = await getMenu()
    const newMenuItem = { id: recipes.length + 1, name, description, price, image }
    menu.push(newMenuItem)
    response.status(201).send(newMenuItem)
})

module.exports = router

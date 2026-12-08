const path = require('path')
const router = require('express').Router()
const { fetchdb, ObjectId } = require('../../../dbconnect')

let collection = null
const getMenu = async () => {
    if (!collection) collection = await fetchdb('FoodTruck', 'Menu')
    return collection
}

// GET /api/v1/menu
router.get('/', async (_, response) => {
    // finished
    try {
        const menu = await getMenu()
        response.send(await menu.find().toArray())
    } catch (error) {
        console.error(error)
        response.status(500).send({ error: 'Failed to fetch menu items' })
    }
})

// GET /api/v1/menu/:id
router.get('/:id', async (request, response) => {
    const { id } = request.params
    // finished
    if (!ObjectId.isValid(id)) {
        return response.status(400).send({ error: 'Invalid menu item ID' })
    }

    try {
        const menu = await getMenu()
        const menuItem = await menu.findOne({ _id: new ObjectId(id) })

        if (!menuItem) {
            return response.status(404).send({ error: 'Menu item not found' })
        }

        response.send(menuItem)
    } catch (error) {
        console.error(error)
        response.status(500).send({ error: 'Failed to fetch menu item' })
    }
})

// POST /api/v1/menu
// Body: { name, description, price, image }
router.post('/', async (request, response) => {
    const { name, description, price, image } = request.body


    // fixed the errors, recipes was not defined, and menu.push() cannot be used because menu is a MongoDB collection, not an array.
    // - izaiah
    if (!name || !description || typeof price !== 'number' || !image) {
        return response.status(400).send({ error: 'Name, description, numeric price, and image are required!' })
    }

    try {
        const menu = await getMenu()
        const newMenuItem = { name, description, price, image }
        // instead of pushing, you should use insertOne to add a new document to the database collection
        // - izaiah
        const result = await menu.insertOne(newMenuItem)

        response.status(201).send({ ...newMenuItem, _id: result.insertedId })
    } catch (error) {
        console.error(error)
        response.status(500).send({ error: 'Failed to add menu item' })
    }
})

module.exports = router

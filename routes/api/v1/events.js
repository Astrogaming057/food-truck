const router = require('express').Router()
const { fetchdb, ObjectId } = require('../../../dbconnect')

let collection = null
const events = async () => {
    if (!collection) collection = await fetchdb('FoodTruck', 'Events')
    return collection
}

// GET /api/v1/events
router.get('/', async (request, response) => {
    const events = await events()
    
response.send(await events.find().toArray())
   
})

// GET /api/v1/events/:id
router.get('/:id', async (request, response) => {
    const events = await events()
    const { id } = request.params
    // TODO: finsih

})

// POST /api/v1/events
// Body: { name, location, date, time }
router.post('/', async (request, response) => {
    const { name, location, date, time } = request.body
    const events = await events()
    // TODO: finish

})

module.exports = router

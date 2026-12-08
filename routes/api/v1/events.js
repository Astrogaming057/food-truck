const router = require('express').Router()
const { fetchdb, ObjectId } = require('../../../dbconnect')

let collection = null
const getEvents = async () => {
    if (!collection) collection = await fetchdb('FoodTruck', 'Events')
    return collection
}

// GET /api/v1/events
router.get('/', async (request, response) => {
        // finished
    try {
        const events = await getEvents()

response.send(await events.find().toArray())
    } catch (error) {
        console.error(error)
        response.status(500).send({ error: 'Failed to fetch events, but why?.' + error })
    }
})

// GET /api/v1/events/:id
router.get('/:id', async (request, response) => {
    const { id } = request.params
    // finished
    if (!ObjectId.isValid(id)) {
        return response.status(400).send({ error: 'Invalid event ID  :) but thats okay, it happens to the best of us.' })
    }

    try {
        const events = await getEvents()
        const event = await events.findOne({ _id: new ObjectId(id) })

        if (!event) {
            return response.status(404).send({ error: 'Event not found, sorry about that.' })
        }

        response.send(event)
    } catch (error) {
        console.error(error)
        response.status(500).send({ error: 'Failed to fetch event, but why?.' + error })
    }
})

// POST /api/v1/events
// Body: { name, location, date, time }
router.post('/', async (request, response) => {
    const { name, location, date, time } = request.body
    // finished

    if (!name || !location || !date || !time) {
        return response.status(400).send({ error: 'Name, location, date, and time are required' })
    }

    try {
        const events = await getEvents()
        const newevent = { name, location, date, time }
        const result = await events.insertOne(newevent)

        response.status(201).send({ ...newevent, _id: result.insertedId })
    } catch (error) {
        console.error(error)
        response.status(500).send({ error: 'Failed to add event, but why?.' + error })
    }
})

module.exports = router

const express = require('express')

const eventController = require('../controllers/eventController')
const rsvpController = require('../controllers/rsvpController')

const jwtMiddleware = require('../middlewares/jwtMiddleware')

const router = new express.Router()

// create event
router.post('/events',jwtMiddleware,eventController.createEventController)

// get all events
router.get('/events',jwtMiddleware,eventController.getAllEventsController)

// get single event
router.get('/events/:id',jwtMiddleware,eventController.getSingleEventController)

// update event
router.put('/events/:id',jwtMiddleware,eventController.updateEventController)

// delete event
router.delete('/events/:id',jwtMiddleware,eventController.deleteEventController)

// create rsvp
router.post('/events/:eventId/rsvp',jwtMiddleware,rsvpController.createRsvpController)

// get rsvp
router.get('/events/:eventId/rsvp',jwtMiddleware,rsvpController.getRsvpsController)

// get rsvp details for an event
router.get('/events/:eventId/rsvpDetails',jwtMiddleware,rsvpController.getRsvpDetailsController)

// get rsvp details for an event
router.delete('/events/:eventId/rsvp',jwtMiddleware,rsvpController.deleteRsvpController)

module.exports = router
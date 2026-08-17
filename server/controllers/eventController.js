const db = require("../config/db")

// create event controller
exports.createEventController = async (req, res) => {
    console.log("Inside createEventController");

    const { title, description, location, event_date } = req.body
    const userId = req.user.id

    const [result] = await db.query(`INSERT INTO events (title, description, location, event_date, created_by) VALUES (?, ?, ?, ?, ?)`, [title, description || null, location,
        event_date, userId])

    const [events] = await db.query(`SELECT events.id, events.title,
                events.description, events.location, events.event_date, events.created_by, users.name AS creator_name FROM events INNER JOIN users ON events.created_by = users.id WHERE events.id = ?`, [result.insertId])

    res.status(201).json({ event: events[0] })

}

// get all events  
exports.getAllEventsController = async (req, res) => {
    console.log("Inside getAllEventsController");

    const [events] = await db.query(`SELECT events.id, events.title, events.description, events.location, events.event_date, events.created_by, events.created_at, users.name AS creator_name FROM events INNER JOIN users ON events.created_by = users.id ORDER BY events.event_date ASC`)

    res.status(200).json(events)

}

// get a single event
exports.getSingleEventController = async (req, res) => {
    console.log("Inside getSingleEventController");

    const { id } = req.params

    const [events] = await db.query(`SELECT events.id, events.title, events.description, events.location, events.event_date, events.created_by, events.created_at, users.name AS creator_name FROM events INNER JOIN users ON events.created_by = users.id WHERE events.id = ?`, [id])

    if (events.length === 0) {
        res.status(404).json({
            message: "Event not found"
        })
    } else {
        res.status(200).json(events[0])
    }

}

// update event
exports.updateEventController = async (req, res) => {
    console.log("Inside updateEventController");

    const { id } = req.params

    const { title, description, location, event_date } = req.body

    const [events] = await db.query("SELECT * FROM events WHERE id = ?", [id])

    if (events.length === 0) {
        res.status(404).json({
            message: "Event not found"
        })
    } else {
        const event = events[0];
        if (event.created_by !== req.user.id) {
            res.status(401).json({
                message: "You are not allowed to update this event"
            })
        } else {
            await db.query(`UPDATE events SET title = ?, description = ?, location = ?, event_date = ? WHERE id = ?`, [title, description || null, location, event_date, id])

            const [updatedEvents] = await db.query(`SELECT events.id, events.title, events.description, events.location, events.event_date, events.created_by, users.name AS creator_name FROM events INNER JOIN users ON events.created_by = users.id WHERE events.id = ?`, [id])

            res.status(200).json({
                message: "Event updated successfully",
                event: updatedEvents[0]
            })

        }


    }
}

// delete event
exports.deleteEventController = async (req, res) => {
    console.log("Inside deleteEventController");

    const { id } = req.params

    const [events] = await db.query("SELECT * FROM events WHERE id = ?", [id])

    if (events.length === 0) {
        res.status(404).json({
            message: "Event not found"
        })
    } else {
        const event = events[0]

        if (event.created_by !== req.user.id) {
            res.status(401).json({
                message: "You are not allowed to delete this event"
            })
        } else {
            await db.query("DELETE FROM events WHERE id = ?", [id])

            res.status(200).json({
                message: "Event deleted successfully"
            })


        }


    }

}



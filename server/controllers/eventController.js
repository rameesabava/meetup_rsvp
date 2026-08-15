const db = require("../config/db")

// get all events  
exports.getAllEventsController = async (req, res) => {
    
        const [events] = await db.query(`SELECT events.id, events.title, events.description, events.location, events.event_date, events.created_by, events.created_at, users.name AS creator_name FROM events INNER JOIN users ON events.created_by = users.id ORDER BY events.event_date ASC`)

        return res.status(200).json(events)
   
}

// get a single event
const getSingleEventController = async (req, res) => {
   
        const { id } = req.params

        const [events] = await db.query(`SELECT events.id, events.title, events.description, events.location, events.event_date, events.created_by, events.created_at, users.name AS creator_name FROM events INNER JOIN users ON events.created_by = users.id WHERE events.id = ?`, [id])

        if (events.length === 0) {
            return res.status(404).json({
                message: "Event not found"
            })
        }

        return res.status(200).json(events[0])
   }


// create event controller
const createEventController = async (req, res) => {

           const { title, description, location, event_date } = req.body

           const [result] = await db.query(`INSERT INTO events (title, description, location, event_date, created_by) VALUES (?, ?, ?, ?, ?)`, [title, description || null, location,
            event_date, userId])

        const [events] = await db.query(`SELECT events.id, events.title,
                events.description, events.location, events.event_date, events.created_by, users.name AS creator_name FROM events INNER JOIN users ON events.created_by = users.id WHERE events.id = ?`, [result.insertId])

        return res.status(201).json({ event: events[0] })

   }


// update event
const updateEventController = async (req, res) => {
            const { id } = req.params

        const { title, description, location, event_date } = req.body
      
        const [events] = await db.query("SELECT * FROM events WHERE id = ?",[id])

        if (events.length === 0) {
            return res.status(404).json({
                message: "Event not found"
            })
        }

        const event = events[0];
                if (event.created_by !== req.user.id) {
            return res.status(403).json({
                message: "You are not allowed to update this event"
            })
        }

        await db.query(`UPDATE events SET title = ?, description = ?, location = ?, event_date = ? WHERE id = ?`, [title, description || null, location, event_date, id])

        const [updatedEvents] = await db.query(`SELECT events.id, events.title, events.description, events.location, events.event_date, events.created_by, users.name AS creator_name FROM events INNER JOIN users ON events.created_by = users.id WHERE events.id = ?`, [id])

        return res.status(200).json({
            message: "Event updated successfully",
            event: updatedEvents[0]
        })
    
}


// delete event
const deleteEventController = async (req, res) => {
    
        const { id } = req.params

        const [events] = await db.query("SELECT * FROM events WHERE id = ?", [id])

        if (events.length === 0) {
            return res.status(404).json({
                message: "Event not found"
            })
        }

        const event = events[0]

        if (event.created_by !== req.user.id) {
            return res.status(403).json({
                message: "You are not allowed to delete this event"
            })
        }

        await db.query("DELETE FROM events WHERE id = ?", [id])

        return res.status(200).json({
            message: "Event deleted successfully"
        })
  
}



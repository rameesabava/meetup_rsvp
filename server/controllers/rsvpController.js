const db = require("../config/db")

// create rsvp
exports.createRsvpController = async (req, res) => {
    console.log("Inside createRsvpController")

    const userId = req.user.id
    const { eventId } = req.params
    const { status } = req.body

    // check whether the event exists or not
    const [events] = await db.query("SELECT * FROM events WHERE id = ?", [eventId])

    if (events.length === 0) {
        res.status(404).json({
            message: "Event not found"
        })
    } else {
        // check whether the user RSVP for that event
        const [existingRsvp] = await db.query("SELECT * FROM rsvps WHERE user_id = ? AND event_id = ?", [userId, eventId])

        // If RSVP already exists, update it
        if (existingRsvp.length > 0) {
            await db.query("UPDATE rsvps SET status = ? WHERE user_id = ? AND event_id = ?", [status, userId, eventId])
            res.status(200).json({
                message: "RSVP updated successfully"
            })
        } else {
            // if not exists, create a new RSVP
            await db.query("INSERT INTO rsvps (user_id, event_id, status) VALUES (?, ?, ?)",
                [userId, eventId, status || "going"])

            res.status(201).json({
                message: "RSVP created successfully"
            })

        }
    }

}
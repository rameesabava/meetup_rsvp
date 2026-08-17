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

// get all RSVPs for an event
exports.getRsvpsController = async (req, res) => {
    console.log("Inside getRsvpsController")

    const { eventId } = req.params

    // check whether event exists or not
    const [events] = await db.query("SELECT * FROM events WHERE id = ?", [eventId])

    if (events.length === 0) {
        res.status(404).json({
            message: "Event not found"
        })
    } else {
        // Get all users who respond
        const [rsvps] = await db.query(`SELECT rsvps.id, rsvps.status, rsvps.created_at, users.id AS user_id, users.name, users.email FROM rsvps INNER JOIN users ON rsvps.user_id = users.id WHERE rsvps.event_id = ? ORDER BY rsvps.created_at DESC`, [eventId])

        res.status(200).json(rsvps)

    }


}

// get RSVP details for an event
exports.getRsvpDetailsController = async (req, res) => {
    console.log("Inside getRsvpDetailsController")

    const { eventId } = req.params

    // check whether event exists or not
    const [events] = await db.query("SELECT * FROM events WHERE id = ?", [eventId])

    if (events.length === 0) {
        res.status(404).json({
            message: "Event not found"
        })
    } else {
        // Get RSVP counts
        const [rsvpDetails] = await db.query(`SELECT COUNT(*) AS total, SUM(status = 'going') AS going, SUM(status = 'maybe') AS maybe, SUM(status = 'declined') AS declined FROM rsvps
        WHERE event_id = ?`, [eventId])

        res.status(200).json(rsvpDetails[0])

    }
}

// cancel RSVP
exports.deleteRsvpController = async (req, res) => {
    console.log("Inside deleteRsvpController")

    const userId = req.user.id
    const { eventId } = req.params

    // check whether RSVP exists or not
    const [rsvps] = await db.query("SELECT * FROM rsvps WHERE user_id = ? AND event_id = ?", [userId, eventId])

    if (rsvps.length === 0) {
        res.status(404).json({
            message: "RSVP not found"
        })
    } else {
        // if exists, delete RSVP
        await db.query("DELETE FROM rsvps WHERE user_id = ? AND event_id = ?", [userId, eventId])

        res.status(200).json({
            message: "RSVP cancelled successfully"
        })
    }

}


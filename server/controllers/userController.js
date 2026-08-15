const db = require("../config/db")
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// user login
exports.loginController = async (req, res) => {
    console.log("Inside loginController");

    const { email, password } = req.body

    // check email is in db
    const [users] = await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        )

    if (users.length>0) {
        const user = users[0]
        // if present, check password
        const isPasswordMatch = await bcrypt.compare(password, user.password)
        if (isPasswordMatch) {
            const token = jwt.sign({ id:user.id, email: user.email }, process.env.JWTSECRET)
            res.status(200).json({
                user: { id: user.id, name: user.name, email: user.email }, token
            })
        } else {
            res.status(409).json("Invalid Email or Password")
        }
    } else {
        // if not present
        res.status(409).json("Invalid Email...Please register!!!")
    }

}
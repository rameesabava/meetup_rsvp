const jwt = require('jsonwebtoken')

const jwtMiddleware = (req, res, next) => {
    console.log("Inside Authentication Middleware");
    const token = req.headers['authorization'].split(" ")[1]
    console.log(token);
    if (token) {
        try {
            const jwtresponse = jwt.verify(token, process.env.JWTSECRET)
            console.log(jwtresponse);
            req.user = jwtresponse

            next()

        } catch (err) {
            res.status(401).json("Invalid Token... Please Login!!!")
        }
    } else {
        res.status(401).json("Authorization failed...Token Missing!!!!")
    }


}

module.exports = jwtMiddleware
const JWT = require('jsonwebtoken');

module.exports = function (req, res, next) {
     const token = req.header('x-auth-token');
    if (!token) return res.status(401).send('Access Denied and No Token Provided');

    try {
        const verified = JWT.verify(token, "jwtPrivateKey"); // Ensure TOKEN_SECRET is correctly set
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).send('Invalid Token');
    } 

       /*  const authHeader = req.header('Authorization');
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).send('Access Denied and No Token Provided');
        }
    
        const token = authHeader.split(' ')[1];
    
        try {
            const verified = jwt.verify(authHeader, 'jwtPrivateKey');
            req.user = verified;
            next();
        } catch (err) {
            res.status(400).send('Invalid Token');
        } */
}
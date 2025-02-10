const { User, validateUser } = require('../Model/User');
const express = require('express');
const router = express.Router();
const _ = require('lodash');
const bcrypt = require('bcrypt');
const JWT = require('jsonwebtoken');
const auth = require('../Middleware/auth');

router.get('/me',auth, async (req, res) => {
    const user = await User.findById(req.user._id).select('-password');
    res.send(user); 
});

router.post('/', async (req, res) => {
    const { error } = validateUser(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    const user = await User.findOne({ email: req.body.email });
    if (user) return res.status(400).send('User already registered.');
    try {
        const newUser = new User({
            name: req.body.name,
            email: req.body.email,
            password: req.body.password
        });
        
        const salt = await bcrypt.genSalt(10);
        newUser.password = await bcrypt.hash(req.body.password, salt);
        await newUser.save();
        const token = newUser.generateAuthToken();
        res.header("x-auth-token",token).send(_.pick(newUser,["_id","name","email","password"]));  
       
        

        
    } catch (err) {
        res.status(500).send(err.message);
    }
});

module.exports = router;
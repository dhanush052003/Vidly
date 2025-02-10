const express = require('express');
const router = express.Router();
const { Rental, validateRental } = require('../Model/Rental'); // Corrected import
const { Movie } = require('../Model/movie');
const { Customer } = require('../Model/customer'); // Corrected import
const { mongo, default: mongoose } = require('mongoose');

router.get('/',auth, async (req, res) => {
    try {
        const rentals = await Rental.find().sort('-dateOut');
        if (!rentals || rentals.length === 0) return res.status(404).send('No rental found');
        res.send(rentals);
    } catch (ex) {
        res.status(400).send(ex.message);
    }
});

router.post('/',auth, async (req, res) => {
    const { error } = validateRental(req.body);
    if (error) return res.status(400).send(error.details[0].message);
    if(!mongoose.Types.ObjectId.isValid(req.body.customerId)) return res.status(400).send('Invalid customer ID');
    const customer = await Customer.findById(req.body.customerId);
    if (!customer) return res.status(400).send('Invalid customer');
    if(!mongoose.Types.ObjectId.isValid(req.body.movieId)) return res.status(400).send('Invalid movie ID');
    const movie = await Movie.findById(req.body.movieId);
    if (!movie) return res.status(400).send('Invalid movie');
    if (movie.numberInStock === 0) return res.status(400).send('Movie not in stock');

    try {
        const rental = new Rental({
            customer: {
                _id: customer._id,
                name: customer.name,
                phone: customer.phone
            },
            movie: {
                _id: movie._id,
                title: movie.title,
                dailyRentalRate: movie.dailyRentalRate
            }
        });

         await rental.save();
        movie.numberInStock--;
        await movie.save();

        res.send(rental);

    } catch (ex) {
        res.status(500).send(ex.message);
    }
});

module.exports = router; // Ensure correct export
const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Joi = require('joi');
app.use(express.json());

const geners = require('./Router/geners');
const movies = require('./Router/movies');
const customers = require('./Router/Customers'); // Corrected import
const rentals = require('./Router/Rentals');
const user = require('./Router/Register'); // Corrected import
const auth = require('./Router/Auth');

const uri = "mongodb+srv://koushikbs:koushik%40407@cluster1.2xhj5.mongodb.net/mongodemoproject?retryWrites=true&w=majority&appName=Cluster1";

// Connect to MongoDB using Mongoose
mongoose.connect(uri)
  .then(() => console.log("Connected to MongoDB!"))
  .catch(err => console.error("Could not connect to MongoDB...", err));

app.use('/api/movies', movies); // Ensure this path is correct
app.use('/api/genres', geners);
app.use('/api/customers', customers); // Corrected the path to match the file name
app.use('/api/rentals', rentals);
app.use('/api/users', user); // Ensure correct usage
app.use('/api/auth', auth);

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on port ${port}...`));





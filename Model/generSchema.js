const mongoose = require('mongoose');
const Joi = require('joi');

const uri = "mongodb+srv://koushikbs:koushik%40407@cluster1.2xhj5.mongodb.net/mongodemoproject?retryWrites=true&w=majority&appName=Cluster1";

// Connect to MongoDB using Mongoose
mongoose.connect(uri)
  .then(() => console.log("Connected to MongoDB!"))
  .catch(err => console.error("Could not connect to MongoDB...", err));

const genreSchema = new mongoose.Schema({
  name: { type: String, required: true }
});

const Geners = mongoose.model('Geners', genreSchema);

function validateGenre(genre) {
  const schema = Joi.object({
    name: Joi.string().min(3).required()
  });
  return schema.validate(genre);
}

module.exports = {
  Geners,
  validateGenre,
  genreSchema
};
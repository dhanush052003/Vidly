const Joi = require('joi');
const express = require('express');
const router = express.Router();
const { Geners, validateGenre } = require('../Model/generSchema');
const mongoose = require('mongoose');
const auth = require('../Middleware/auth');  

// Get all genres
router.get('/',auth, async (req, res) => {
  try {
    const result = await Geners.find();
    res.send(result);
  } catch (ex) {
    res.status(500).send(ex.message);
  }
});

// Create a new genre
router.post('/',auth, async (req, res) => {
  const { error } = validateGenre(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const geners = new Geners({
      name: req.body.name
    });
    const result = await geners.save();
    res.send(result);
  } catch (ex) {
    res.status(500).send(ex.message);
  }
});

// Update a genre
router.put('/:id',auth, async (req, res) => {
  const { error } = validateGenre(req.body);
  if (error) return res.status(400).send(error.details[0].message);

  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).send('Invalid genre ID.');
  }

  try {
    const update = await Geners.findByIdAndUpdate(req.params.id, {
      name: req.body.name
    }, { new: true });
    if (!update) return res.status(404).send("The genre with the given ID was not found");
    res.send(update);
  } catch (ex) {
    res.status(500).send(ex.message);
  }
});

// Delete a genre
router.delete('/:id',auth, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).send('Invalid genre ID.');
  }
  try {
    const result = await Geners.findByIdAndDelete(req.params.id);
    if (!result) return res.status(404).send("The genre with the given ID was not found");
    res.send(result);
  } catch (ex) {
    res.status(500).send(ex.message);
  }
});

// Get genre by ID
router.get('/:id',auth, async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).send('Invalid genre ID.');
  }
  try {
    const result = await Geners.findById(req.params.id);
    if (!result) return res.status(404).send("The genre with the given ID was not found");
    res.send(result);
  } catch (ex) {
    res.status(500).send(ex.message);
  }
});

module.exports = router;


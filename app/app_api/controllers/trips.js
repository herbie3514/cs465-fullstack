const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Note: if your model file is named trips.js, change '../models/travlr' to '../models/trips'
const Model = mongoose.model('trips');

// GET: /api/trips - Lists all the trips
const tripsList = async (req, res) => {
  try {
    const q = await Model.find({}).exec();
    if (!q || q.length === 0) {
      return res.status(404).json({ message: 'No trips found' });
    }
    return res.status(200).json(q);
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving trips', error: err.message });
  }
};

// GET: /api/trips/:tripCode - Lists a single trip
const tripsFindByCode = async (req, res) => {
  try {
    const q = await Model.find({ code: req.params.tripCode }).exec();
    if (!q || q.length === 0) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(200).json(q);
  } catch (err) {
    return res.status(500).json({ message: 'Error retrieving trip', error: err.message });
  }
};

// POST: /api/trips - Adds a new Trip
const tripsAddTrip = async (req, res) => {
  try {
    const newTrip = new Model({
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    });
    const savedTrip = await newTrip.save();
    return res.status(201).json(savedTrip);
  } catch (err) {
    return res.status(400).json({ message: 'Error adding trip', error: err.message });
  }
};

// PUT: /api/trips/:tripCode - Updates an existing Trip
const tripsUpdateTrip = async (req, res) => {
  try {
    const updatedTrip = await Model.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        code: req.body.code,
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
      },
      { new: true }
    ).exec();

    if (!updatedTrip) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(200).json(updatedTrip);
  } catch (err) {
    return res.status(500).json({ message: 'Error updating trip', error: err.message });
  }
};

// DELETE: /api/trips/:tripCode - Deletes an existing Trip
const tripsDeleteTrip = async (req, res) => {
  try {
    const deletedTrip = await Model.findOneAndDelete({ code: req.params.tripCode }).exec();
    if (!deletedTrip) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(200).json({ message: 'Trip deleted successfully', deletedTrip });
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting trip', error: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};
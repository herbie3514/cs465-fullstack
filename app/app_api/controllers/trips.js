const mongoose = require('mongoose');
const Trip = require('../models/travlr');
const Model = mongoose.model('trips');
const TripCatalogEngine = require('../utils/tripCatalogEngine');

// GET: /api/trips - supports filtering, Merge Sort, and pagination
const tripsList = async (req, res) => {
    try {
        const trips = await Model.find({}).lean().exec();
        const engine = new TripCatalogEngine(trips);

        const hasQueryParams = Object.keys(req.query).length > 0;
        if (hasQueryParams) {
            const result = engine.queryTrips({
                search: req.query.search,
                maxPrice: req.query.maxPrice,
                sortBy: req.query.sortBy || 'code',
                order: req.query.order || 'asc',
                page: req.query.page || 1,
                limit: req.query.limit || 10
            });
            return res.status(200).json(result);
        }

        return res.status(200).json(engine.mergeSort(trips, 'code', 'asc'));
    } catch (err) {
        return res.status(500).json({ message: 'Error retrieving trips', error: err.message });
    }
};

// GET: /api/trips/:tripCode - retrieves single trip via O(1) hash map index
const tripsFindByCode = async (req, res) => {
    try {
        const trips = await Model.find({}).lean().exec();
        const engine = new TripCatalogEngine(trips);
        const match = engine.getTripByCode(req.params.tripCode);

        if (!match) {
            return res.status(404).json({ message: 'Trip not found' });
        }
        return res.status(200).json([match]);
    } catch (err) {
        return res.status(500).json({ message: 'Error looking up trip', error: err.message });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};

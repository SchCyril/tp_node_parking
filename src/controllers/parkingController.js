const parkingService = require('../services/parkingService');

// Récupérer tous les parkings
exports.getAllParkings = (req, res) => {
    try {
        const parkings = parkingService.getAllParkings();
        res.status(200).json(parkings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Récupérer un parking par ID
exports.getParkingById = (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const parking = parkingService.getParkingById(id);
        res.status(200).json(parking);
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};

// Ajouter un parking
exports.addParking = (req, res) => {
    try {
        const parkings = parkingService.addParking(req.body);
        res.status(201).json(parkings);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Mettre à jour un parking
exports.updateParking = (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const parking = parkingService.updateParking(id, req.body);
        res.status(200).json(parking);
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};

// Supprimer un parking
exports.deleteParking = (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const deletedParking = parkingService.deleteParking(id);
        res.status(200).json(deletedParking);
    } catch (err) {
        res.status(404).json({ error: err.message });
    }
};



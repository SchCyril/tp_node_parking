const parkingRepository = require('../repositories/parkingRepository');


// Récupérer tous les parkings
exports.getAllParkings = () => {
    return parkingRepository.getAllParkings();
};

// Récupérer un parking par ID
exports.getParkingById = (id) => {
    return parkingRepository.getParkingById(id);
};

// Sauvegarder les parkings dans le fichier JSON
exports.saveParkings = (parkings) => {
    parkingRepository.saveParkings(parkings);
};

// Mettre à jour un parking
exports.updateParking = (id, updatedParking) => {
    return parkingRepository.updateParking(id, updatedParking);
};

// Supprimer un parking
exports.deleteParking = (id) => {
    return parkingRepository.deleteParkingById(id);
};



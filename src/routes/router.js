const express = require('express');
const router = express.Router();

const parkingController = require('../controllers/parkingController');
const reservationController = require('../controllers/reservationController');

router.get('/parkings', parkingController.getAllParkings);
router.get('/parkings/:id', parkingController.getParkingById);
router.get('/parkings/:id/reservations', reservationController.getReservationsByParkingId);
router.get('/parkings/:id/reservations/:idreservation', reservationController.getReservationIdForParkingId);
router.get('/reservations', reservationController.getAllReservations);


router.post('/parkings/:id/reservations', reservationController.addReservation);
router.post('/parkings', parkingController.addParking);


router.put('/parkings/:id', parkingController.updateParking);
router.put('/parkings/:id/reservations/:idreservation', reservationController.updateReservation);

router.delete('/parkings/:id', parkingController.deleteParking);
router.delete('/parkings/:id/reservations/:idreservations', reservationController.deleteReservation);


module.exports = router;

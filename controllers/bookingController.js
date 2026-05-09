// controllers/bookingController.js

exports.createBooking = async (req, res) => {

    try {

        const {
            name,
            plateNumber,
            parkingSlot,
            bookingTime
        } = req.body;

        const booking = {

            name,
            plateNumber,
            parkingSlot,
            bookingTime

        };

        res.status(201).json({
            message: "Booking Created",
            booking
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
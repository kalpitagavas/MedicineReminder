// controller/logController.js
const Log = require("../models/logSchema");

const createLog = async (req, res) => {
    try {
        const log = await Log.create(req.body);
        res.status(201).json({ success: true, data: log });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

const getUserHistory = async (req, res) => {
    try {
        const history = await Log.find({ userId: req.params.userId })
            .populate('medicineId', 'name dosage')
            .sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: history });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// Ensure this is exactly like this:
module.exports = { createLog, getUserHistory };
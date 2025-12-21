"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const patientService_1 = __importDefault(require("../services/patientService"));
const validators_1 = require("../utils/validators");
const entryValidators_1 = require("../utils/entryValidators");
const router = express_1.default.Router();
router.get('/', (_req, res) => {
    res.json(patientService_1.default.getPatients());
});
router.get('/:id', (req, res) => {
    const patient = patientService_1.default.getPatient(req.params.id);
    if (!patient)
        return res.status(404).send({ error: 'not found' });
    return res.json(patient);
});
router.post('/', (req, res) => {
    try {
        const parsed = validators_1.NewPatientSchema.parse(req.body);
        const added = patientService_1.default.addPatient(parsed);
        return res.status(201).json(added);
    }
    catch (error) {
        if (error instanceof Error)
            return res.status(400).send({ error: error.message });
        return res.status(400).send({ error: 'malformatted data' });
    }
});
router.post('/:id/entries', (req, res) => {
    try {
        const parsed = entryValidators_1.NewEntrySchema.parse(req.body);
        const added = patientService_1.default.addEntry(req.params.id, parsed);
        if (!added)
            return res.status(404).send({ error: 'patient not found' });
        return res.status(201).json(added);
    }
    catch (error) {
        if (error instanceof Error)
            return res.status(400).send({ error: error.message });
        return res.status(400).send({ error: 'malformatted data' });
    }
});
exports.default = router;

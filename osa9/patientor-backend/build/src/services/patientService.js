"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const patients_1 = __importDefault(require("../../data/patients"));
const uuid_1 = require("uuid");
const getPatients = () => patients_1.default.map(({ id, name, dateOfBirth, gender, occupation }) => ({ id, name, dateOfBirth, gender, occupation }));
const getPatient = (id) => patients_1.default.find(p => p.id === id);
const addPatient = (patient) => {
    const newPatient = { id: (0, uuid_1.v4)(), entries: [], ...patient };
    patients_1.default.push(newPatient);
    return newPatient;
};
const addEntry = (patientId, entry) => {
    const patient = patients_1.default.find(p => p.id === patientId);
    if (!patient)
        return undefined;
    const newEntry = { id: (0, uuid_1.v4)(), ...entry };
    patient.entries.push(newEntry);
    return newEntry;
};
exports.default = { getPatients, getPatient, addPatient, addEntry };

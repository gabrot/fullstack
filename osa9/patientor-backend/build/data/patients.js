"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const types_1 = require("../src/types");
const patients = [
    {
        id: '1',
        name: 'John Doe',
        ssn: '123-45-6789',
        occupation: 'Engineer',
        gender: types_1.Gender.Male,
        dateOfBirth: '1980-01-01',
        entries: []
    },
    {
        id: '2',
        name: 'Mary Smith',
        ssn: '987-65-4321',
        occupation: 'Teacher',
        gender: types_1.Gender.Female,
        dateOfBirth: '1990-05-05',
        entries: []
    }
];
exports.default = patients;

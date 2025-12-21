"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewPatientSchema = void 0;
const zod_1 = require("zod");
const types_1 = require("../types");
exports.NewPatientSchema = zod_1.z.object({
    name: zod_1.z.string(),
    ssn: zod_1.z.string(),
    occupation: zod_1.z.string(),
    gender: zod_1.z.nativeEnum(types_1.Gender),
    dateOfBirth: zod_1.z.string().refine((d) => !Number.isNaN(Date.parse(d)), { message: 'Invalid date' })
});

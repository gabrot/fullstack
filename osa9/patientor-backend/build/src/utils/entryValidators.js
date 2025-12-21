"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NewEntrySchema = void 0;
const zod_1 = require("zod");
const types_1 = require("../types");
const base = zod_1.z.object({
    date: zod_1.z.string().refine((d) => !Number.isNaN(Date.parse(d)), { message: 'Invalid date' }),
    specialist: zod_1.z.string(),
    description: zod_1.z.string(),
    diagnosisCodes: zod_1.z.array(zod_1.z.string()).optional()
});
const healthCheck = base.extend({
    type: zod_1.z.literal('HealthCheck'),
    healthCheckRating: zod_1.z.nativeEnum(types_1.HealthCheckRating)
});
const occupational = base.extend({
    type: zod_1.z.literal('OccupationalHealthcare'),
    employerName: zod_1.z.string().optional(),
    sickLeave: zod_1.z
        .object({ startDate: zod_1.z.string(), endDate: zod_1.z.string() })
        .optional()
});
const hospital = base.extend({
    type: zod_1.z.literal('Hospital'),
    discharge: zod_1.z.object({ date: zod_1.z.string(), criteria: zod_1.z.string() }).optional()
});
exports.NewEntrySchema = zod_1.z.discriminatedUnion('type', [healthCheck, occupational, hospital]);

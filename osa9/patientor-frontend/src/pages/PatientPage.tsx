import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getPatient, addEntry } from '../services/patients';
import { getDiagnoses } from '../services/diagnoses';
import { Patient, NewEntry, Diagnosis } from '../types';

const PatientPage: React.FC = () => {
  const { id } = useParams();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);

  const fetch = async () => {
    if (!id) return;
    try {
      const p = await getPatient(id);
      setPatient(p);
    } catch (e: unknown) {
      setError('could not fetch patient');
    }
  };

  useEffect(() => {
    fetch();
    getDiagnoses().then((d) => setDiagnoses(d)).catch(() => {});
  }, [id]);

  const handleAdd = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!id) return;
    const form = e.currentTarget as HTMLFormElement & { date: any; specialist: any; description: any; rating: any };
    const codes = Array.from(form.querySelectorAll('input[name="codes"]:checked')).map((i) => (i as HTMLInputElement).value);

    const typeVal = (form.querySelector('select[name="type"]') as HTMLSelectElement).value;
    const dateVal = (form.querySelector('input[name="date"]') as HTMLInputElement).value;
    const specialistVal = (form.querySelector('input[name="specialist"]') as HTMLInputElement).value;
    const descriptionVal = (form.querySelector('input[name="description"]') as HTMLInputElement).value;

    const base: any = {
      type: typeVal,
      date: dateVal,
      specialist: specialistVal,
      description: descriptionVal,
      diagnosisCodes: codes.length ? codes : undefined,
    };

    let newEntry: NewEntry;

    if (typeVal === 'HealthCheck') {
      const ratingVal = (form.querySelector('input[name="rating"]') as HTMLInputElement).value;
      newEntry = { ...base, healthCheckRating: Number(ratingVal) } as NewEntry;
    } else if (typeVal === 'Hospital') {
      const dischargeDate = (form.querySelector('input[name="dischargeDate"]') as HTMLInputElement).value;
      const dischargeCriteria = (form.querySelector('input[name="dischargeCriteria"]') as HTMLInputElement).value;
      newEntry = { ...base, discharge: { date: dischargeDate, criteria: dischargeCriteria } } as NewEntry;
    } else {
      const employer = (form.querySelector('input[name="employerName"]') as HTMLInputElement).value;
      newEntry = { ...base, employerName: employer } as NewEntry;
    }

    try {
      await addEntry(id, newEntry);
      setError(null);
      fetch();
    } catch (err: unknown) {
      setError('failed to add entry');
    }
  };

  if (error) return <div role="alert">{error}</div>;

  return (
    <div>
      {patient ? (
        <div>
          <h2>{patient.name}</h2>
          <p>ssn: {patient.ssn}</p>
          <p>occupation: {patient.occupation}</p>

          <h3>Entries</h3>
          <ul>
            {patient.entries.map((e: any) => (
              <li key={e.id}>
                <div>{e.date} - {e.description}</div>
                <div>type: {e.type}</div>
                {e.type === 'HealthCheck' && <div>rating: {e.healthCheckRating}</div>}
                {e.type === 'Hospital' && e.discharge && (
                  <div>discharge: {e.discharge.date} - {e.discharge.criteria}</div>
                )}
                {e.type === 'OccupationalHealthcare' && e.employerName && (
                  <div>employer: {e.employerName}</div>
                )}
              </li>
            ))}
          </ul>

          <h3>Add Entry</h3>
          <form onSubmit={handleAdd}>
            <div>
              type <select name="type">
                <option value="HealthCheck">HealthCheck</option>
                <option value="Hospital">Hospital</option>
                <option value="OccupationalHealthcare">OccupationalHealthcare</option>
              </select>
            </div>
            <div>
              date <input name="date" type="date" />
            </div>
            <div>
              specialist <input name="specialist" />
            </div>
            <div>
              description <input name="description" />
            </div>

            <div>
              <h4>Diagnoses</h4>
              {diagnoses.map((d) => (
                <div key={d.code}>
                  <label>
                    <input type="checkbox" name="codes" value={d.code} /> {d.code} {d.name}
                  </label>
                </div>
              ))}
            </div>

            <div>
              <div>
                rating <input name="rating" type="number" defaultValue={0} min={0} max={3} />
              </div>

              <div>
                discharge date <input name="dischargeDate" type="date" />
                criteria <input name="dischargeCriteria" />
              </div>

              <div>
                employer <input name="employerName" />
              </div>
            </div>
            <button type="submit">add</button>
          </form>
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
};

export default PatientPage;

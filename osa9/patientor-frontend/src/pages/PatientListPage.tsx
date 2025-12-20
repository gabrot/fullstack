import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPatients } from '../services/patients';
import { NonSensitivePatient } from '../types';

const PatientListPage: React.FC = () => {
  const [patients, setPatients] = useState<NonSensitivePatient[]>([]);

  useEffect(() => {
    getPatients().then((data) => setPatients(data));
  }, []);

  return (
    <div>
      <h2>Patients</h2>
      <ul>
        {patients.map((p) => (
          <li key={p.id}>
            <Link to={`/patients/${p.id}`}>{p.name}</Link> ({p.occupation})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PatientListPage;

import { describe, test, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PatientPage from './PatientPage';
import * as patientService from '../services/patients';
import * as diagService from '../services/diagnoses';

vi.mock('../services/patients');
vi.mock('../services/diagnoses');

vi.mock('react-router-dom', async () => {
  const actual = (await vi.importActual('react-router-dom')) as any;
  return {
    ...actual,
    useParams: () => ({ id: '1' }),
  };
});

describe('PatientPage', () => {
  test('shows diagnoses and sends selected codes when adding entry', async () => {
    (patientService.getPatient as any).mockResolvedValue({ id: '1', name: 'John', ssn: 'x', occupation: 'x', dateOfBirth: '', gender: 'male', entries: [] });
    (patientService.addEntry as any).mockResolvedValue({ id: 'e1', description: 'All good' });

    (diagService.getDiagnoses as any).mockResolvedValue([
      { code: 'D1', name: 'Flu' },
      { code: 'D2', name: 'Cold' },
    ]);

    const { container } = render(<PatientPage />);

    // wait for patient and diagnoses to appear
    await screen.findByText('John');
    const checkbox = await screen.findByLabelText(/D1/);
    expect(checkbox).not.toBeNull();

    // fill form using input name selectors
    const dateInput = container.querySelector('input[name="date"]') as HTMLInputElement;
    const specialist = container.querySelector('input[name="specialist"]') as HTMLInputElement;
    const description = container.querySelector('input[name="description"]') as HTMLInputElement;

    await userEvent.type(dateInput, '2020-01-01');
    await userEvent.type(specialist, 'Dr Who');
    await userEvent.type(description, 'All good');

    // select diagnosis code D1
    const codeBox = screen.getByLabelText(/D1/);
    await userEvent.click(codeBox);

    const addButton = container.querySelector('button[type="submit"]') as HTMLButtonElement;
    await userEvent.click(addButton);

    expect(patientService.addEntry).toHaveBeenCalled();
    const calls = (patientService.addEntry as any).mock.calls;
    const calledWith = calls[calls.length - 1][1];
    expect(calledWith.diagnosisCodes).toEqual(['D1']);
  });

  test('can add hospital entry with discharge', async () => {
    (patientService.getPatient as any).mockResolvedValue({ id: '1', name: 'John', ssn: 'x', occupation: 'x', dateOfBirth: '', gender: 'male', entries: [] });
    (patientService.addEntry as any).mockResolvedValue({ id: 'e2', description: 'Hospitalized' });

    (diagService.getDiagnoses as any).mockResolvedValue([]);

    const { container } = render(<PatientPage />);
    await screen.findByText('John');

    // select the first form and use its fields to avoid duplicates from React strict-mode
    const formEl = container.querySelector('form') as HTMLFormElement;
    const typeSelect = formEl.querySelector('select[name="type"]') as HTMLSelectElement;
    await userEvent.selectOptions(typeSelect, 'Hospital');
    expect(typeSelect.value).toBe('Hospital');

    const dateInput = formEl.querySelector('input[name="date"]') as HTMLInputElement;
    const specialist = formEl.querySelector('input[name="specialist"]') as HTMLInputElement;
    const description = formEl.querySelector('input[name="description"]') as HTMLInputElement;
    const dischargeDate = formEl.querySelector('input[name="dischargeDate"]') as HTMLInputElement;
    const dischargeCriteria = formEl.querySelector('input[name="dischargeCriteria"]') as HTMLInputElement;

    await userEvent.type(dateInput, '2021-02-02');
    await userEvent.type(specialist, 'Dr Hosp');
    await userEvent.type(description, 'Needs care');
    await userEvent.type(dischargeDate, '2021-02-10');
    await userEvent.type(dischargeCriteria, 'Recovered');

    const addButton = formEl.querySelector('button[type="submit"]') as HTMLButtonElement;
    await userEvent.click(addButton);

    expect(patientService.addEntry).toHaveBeenCalled();
    const calls = (patientService.addEntry as any).mock.calls;
    const calledWith = calls[calls.length - 1][1];
    expect(calledWith.type).toBe('Hospital');
    // discharge should be present for Hospital entries
    expect(calledWith.discharge).toEqual({ date: '2021-02-10', criteria: 'Recovered' });
  });

  test('renders existing entries with type-specific details', async () => {
    (patientService.getPatient as any).mockResolvedValue({ id: '1', name: 'John', ssn: 'x', occupation: 'x', dateOfBirth: '', gender: 'male', entries: [
      { id: 'a', date: '2020-01-01', type: 'HealthCheck', description: 'OK', specialist: 'Dr', healthCheckRating: 1 },
      { id: 'b', date: '2021-02-02', type: 'Hospital', description: 'Surgery', specialist: 'Dr', discharge: { date: '2021-02-10', criteria: 'Good' } },
      { id: 'c', date: '2022-03-03', type: 'OccupationalHealthcare', description: 'Work injury', specialist: 'Dr', employerName: 'ACME' }
    ]});

    (diagService.getDiagnoses as any).mockResolvedValue([]);

    render(<PatientPage />);
    // wait for entries to render (avoid multiple matching 'John' caused by strict-mode)
    await screen.findByText(/rating: 1/);

    // healthcheck rating
    expect(screen.getByText(/rating: 1/)).not.toBeNull();
    // hospital discharge
    expect(screen.getByText(/discharge: 2021-02-10 - Good/)).not.toBeNull();
    // employer
    expect(screen.getByText(/employer: ACME/)).not.toBeNull();
  });
});
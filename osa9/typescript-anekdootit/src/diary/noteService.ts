import { DiaryEntry, NewDiaryEntry } from './types';

const mockDb: DiaryEntry[] = [
  { id: '1', date: '2023-01-01', weather: 'sunny', visibility: 'great', comment: 'testing' },
];

export const getAllEntries = async (): Promise<DiaryEntry[]> => {
  return Promise.resolve(mockDb);
};

export const createEntry = async (entry: NewDiaryEntry): Promise<DiaryEntry> => {
  const newEntry: DiaryEntry = { id: String(mockDb.length + 1), ...entry };
  mockDb.push(newEntry);
  return Promise.resolve(newEntry);
};

export default { getAllEntries, createEntry };

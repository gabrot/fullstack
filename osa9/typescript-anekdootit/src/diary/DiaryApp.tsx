import React, { useEffect, useState } from 'react';
import { DiaryEntry, NewDiaryEntry } from './types';
import noteService from './noteService';

const DiaryApp: React.FC = () => {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [date, setDate] = useState('');
  const [weather, setWeather] = useState<'sunny' | 'rainy' | 'cloudy' | 'stormy'>('sunny');
  const [visibility, setVisibility] = useState<'great' | 'good' | 'ok' | 'poor'>('good');
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    noteService.getAllEntries().then((data) => setEntries(data));
  }, []);

  const handleSubmit = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    try {
      const newEntry: NewDiaryEntry = { date, weather, visibility, comment };
      const saved = await noteService.createEntry(newEntry);
      setEntries(entries.concat(saved));
      setDate('');
      setComment('');
      setError(null);
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError('Something went wrong');
    }
  };

  return (
    <div>
      <h1>Diaries</h1>
      {error && <div role="alert">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>date <input type="date" value={date} onChange={(e) => setDate(e.target.value)} /></label>
        </div>
        <div>
          weather
          <label>
            <input type="radio" name="weather" value="sunny" checked={weather === 'sunny'} onChange={() => setWeather('sunny')} /> sunny
          </label>
          <label>
            <input type="radio" name="weather" value="rainy" checked={weather === 'rainy'} onChange={() => setWeather('rainy')} /> rainy
          </label>
        </div>
        <div>
          visibility
          <label>
            <input type="radio" name="visibility" value="great" checked={visibility === 'great'} onChange={() => setVisibility('great')} /> great
          </label>
          <label>
            <input type="radio" name="visibility" value="good" checked={visibility === 'good'} onChange={() => setVisibility('good')} /> good
          </label>
        </div>
        <div>
          comment <input value={comment} onChange={(e) => setComment(e.target.value)} />
        </div>
        <button type="submit">add</button>
      </form>
      <ul>
        {entries.map((entry) => (
          <li key={entry.id}>{entry.date} - {entry.comment}</li>
        ))}
      </ul>
    </div>
  );
};

export default DiaryApp;

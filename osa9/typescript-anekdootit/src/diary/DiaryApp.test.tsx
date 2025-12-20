import { describe, test, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DiaryApp from './DiaryApp';
import noteService from './noteService';

afterEach(() => cleanup());
vi.mock('./noteService');

describe('DiaryApp', () => {
  test('renders initial entries', async () => {
    (noteService.getAllEntries as any).mockResolvedValue([
      { id: '1', date: '2023-01-01', weather: 'sunny', visibility: 'great', comment: 'test' },
    ]);

    render(<DiaryApp />);
    expect(await screen.findByText(/2023-01-01/)).toBeTruthy();
  });

  test('adds new entry', async () => {
    (noteService.getAllEntries as any).mockResolvedValue([]);
    (noteService.createEntry as any).mockResolvedValue({ id: '2', date: '2023-02-02', weather: 'sunny', visibility: 'good', comment: 'new' });

    render(<DiaryApp />);
    await userEvent.type(screen.getByLabelText(/date/i), '2023-02-02');
    await userEvent.click(screen.getByLabelText(/sunny/i));
    await userEvent.click(screen.getByLabelText(/great/i));
    await userEvent.type(screen.getByRole('textbox'), 'new');
    await userEvent.click(screen.getByText('add'));

    expect(await screen.findByText(/2023-02-02/)).toBeTruthy();
  });

  test('shows error on creation failure', async () => {
    (noteService.getAllEntries as any).mockResolvedValue([]);
    (noteService.createEntry as any).mockRejectedValue(new Error('bad'));

    render(<DiaryApp />);
    await userEvent.type(screen.getByLabelText(/date/i), '2023-02-02');
    await userEvent.click(screen.getByText('add'));

    expect(await screen.findByRole('alert')).toBeTruthy();
  });
});

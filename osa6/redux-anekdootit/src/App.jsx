import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

const Anecdote = ({ anecdote, handleVote }) => (
  <div>
    <div>{anecdote.content}</div>
    <div>
      has {anecdote.votes}
      <button onClick={() => handleVote(anecdote.id)}>vote</button>
    </div>
  </div>
);

const App = () => {
  const [content, setContent] = useState('');
  const anecdotes = useSelector((state) => state);
  const dispatch = useDispatch();

  const vote = (id) => {
    dispatch({ type: 'VOTE', data: { id } });
  };

  const addAnecdote = (e) => {
    e.preventDefault();
    const anec = { content, id: (100000 * Math.random()).toFixed(0), votes: 0 };
    dispatch({ type: 'CREATE', data: anec });
    setContent('');
  };

  return (
    <div>
      <h1>Anecdotes</h1>

      <form onSubmit={addAnecdote}>
        <input value={content} onChange={({ target }) => setContent(target.value)} />
        <button type="submit">create</button>
      </form>

      {anecdotes
        .slice()
        .sort((a, b) => b.votes - a.votes)
        .map((anecdote) => (
          <Anecdote key={anecdote.id} anecdote={anecdote} handleVote={vote} />
        ))}
    </div>
  );
};

export default App;

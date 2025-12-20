import React, { useState } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
} from 'react-router-dom';

const Menu = () => (
  <div>
    <Link to="/">home</Link> | <Link to="/anecdotes">anecdotes</Link> |{' '}
    <Link to="/create">create new</Link> | <Link to="/about">about</Link>
  </div>
);

const AnecdoteList = ({ anecdotes }) => (
  <div>
    <h2>Anecdotes</h2>
    <ul>
      {anecdotes.map((a) => (
        <li key={a.id}>
          <Link to={`/anecdotes/${a.id}`}>{a.content}</Link>
        </li>
      ))}
    </ul>
  </div>
);

const About = () => (
  <div>
    <h2>About anecdote app</h2>
    <p>According to Wikipedia:</p>
    <em>An anecdote is a brief, revealing account of an individual person or an incident.</em>
  </div>
);

const Footer = () => <div style={{ marginTop: '2rem' }}>Anecdote app for Full Stack Open.</div>;

const Anecdote = ({ anecdotes }) => {
  const id = useParams().id;
  const anecdote = anecdotes.find((a) => a.id === Number(id));
  if (!anecdote) return <div>anecdote not found</div>;
  return (
    <div>
      <h2>{anecdote.content}</h2>
      <p>has {anecdote.votes} votes</p>
      <p>for more info see {anecdote.info}</p>
    </div>
  );
};

import useField from './hooks/useField';

const CreateNew = ({ addNew }) => {
  const navigate = useNavigate();
  const content = useField('text');
  const author = useField('text');
  const info = useField('text');

  const handleSubmit = (e) => {
    e.preventDefault();
    addNew({ content: content.value, author: author.value, info: info.value, votes: 0 });
    navigate('/anecdotes');
  };

  const handleReset = () => {
    content.reset();
    author.reset();
    info.reset();
  };

  return (
    <div>
      <h2>create a new anecdote</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="content">content</label>
          <input id="content" name="content" {...content.inputProps} />
        </div>
        <div>
          <label htmlFor="author">author</label>
          <input id="author" name="author" {...author.inputProps} />
        </div>
        <div>
          <label htmlFor="info">url for more info</label>
          <input id="info" name="info" {...info.inputProps} />
        </div>
        <button type="submit">create</button>
        <button type="button" onClick={handleReset}>
          reset
        </button>
      </form>
    </div>
  );
};

const Home = () => (
  <div>
    <h2>Software anecdotes</h2>
    <p>Welcome to the anecdotes app. Use the menu to navigate.</p>
  </div>
);

const App = () => {
  const [anecdotes, setAnecdotes] = useState([
    {
      content: 'If it hurts, do it more often',
      author: 'Jez Humble',
      info: 'https://martinfowler.com/bliki/FrequencyReducesDifficulty.html',
      votes: 0,
      id: 1,
    },
    {
      content: 'Premature optimization is the root of all evil',
      author: 'Donald Knuth',
      info: 'http://wiki.c2.com/?PrematureOptimization',
      votes: 0,
      id: 2,
    },
  ]);

  const [notification, setNotification] = useState('');

  const addNew = (anecdote) => {
    anecdote.id = Math.max(...anecdotes.map((a) => a.id)) + 1;
    setAnecdotes(anecdotes.concat(anecdote));
    setNotification(`a new anecdote ${anecdote.content} created`);
    setTimeout(() => setNotification(''), 5000);
  };

  return (
    <Router>
      <div>
        <h1> Anecdotes </h1>
        <Menu />
        {notification && <div>{notification}</div>}

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/anecdotes" element={<AnecdoteList anecdotes={anecdotes} />} />
          <Route path="/anecdotes/:id" element={<Anecdote anecdotes={anecdotes} />} />
          <Route path="/create" element={<CreateNew addNew={addNew} />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
};

export default App;

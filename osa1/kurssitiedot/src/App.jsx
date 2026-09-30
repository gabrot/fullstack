import Course from './Course';

const courses = [
  {
    id: 1,
    name: 'Half Stack -sovelluskehitys',
    parts: [
      { id: 1, name: 'Reactin perusteet', exercises: 10 },
      { id: 2, name: 'Tiedonvälitys propseilla', exercises: 7 },
      { id: 3, name: 'Komponenttien tila', exercises: 14 },
      { id: 4, name: 'Redux', exercises: 11 },
    ],
  },
  {
    id: 2,
    name: 'Node.js',
    parts: [
      { id: 1, name: 'Routing', exercises: 3 },
      { id: 2, name: 'Middlewares', exercises: 7 },
    ],
  },
];

const App = () => (
  <main>
    <h1>Kurssitiedot</h1>
    {courses.map((course) => (
      <Course key={course.id} course={course} />
    ))}
  </main>
);

export default App;

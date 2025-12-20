const Header = ({ course }) => <h1>{course}</h1>;

const Part = ({ name, exercises }) => (
  <p>
    {name} {exercises}
  </p>
);

const Content = ({ parts }) => (
  <div>
    {parts.map((part, index) => (
      <Part key={index} name={part.name} exercises={part.exercises} />
    ))}
  </div>
);

const Total = ({ parts }) => {
  const total = parts.reduce((sum, part) => sum + part.exercises, 0);
  return <p>Yhteensä {total} tehtävää</p>;
};

const App = () => {
  const course = {
    name: 'Half Stack -sovelluskehitys',
    parts: [
      { name: 'Reactin perusteet', exercises: 10 },
      { name: 'Tiedonvälitys propseilla', exercises: 7 },
      { name: 'Komponenttien tila', exercises: 14 },
    ],
  };

  return (
    <div>
      <Header course={course.name} />
      <Content parts={course.parts} />
      <Total parts={course.parts} />
    </div>
  );
};

export default App;

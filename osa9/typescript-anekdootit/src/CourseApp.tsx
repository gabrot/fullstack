import React from 'react';

interface CoursePartBase {
  name: string;
  exerciseCount: number;
}

interface CoursePartDescription extends CoursePartBase {
  description: string;
}

interface CoursePartBasic extends CoursePartDescription {
  kind: 'basic';
}

interface CoursePartGroup extends CoursePartBase {
  groupProjectCount: number;
  kind: 'group';
}

interface CoursePartBackground extends CoursePartDescription {
  backgroundMaterial: string;
  kind: 'background';
}

interface CoursePartSpecial extends CoursePartDescription {
  requirements: string[];
  kind: 'special';
}

export type CoursePart = CoursePartBasic | CoursePartGroup | CoursePartBackground | CoursePartSpecial;

const Header: React.FC<{ name: string }> = ({ name }) => <h1>{name}</h1>;

const Part: React.FC<{ part: CoursePart }> = ({ part }) => {
  switch (part.kind) {
    case 'basic':
      return (
        <p>
          {part.name} {part.exerciseCount} - {part.description}
        </p>
      );
    case 'group':
      return (
        <p>
          {part.name} {part.exerciseCount} - project exercises {part.groupProjectCount}
        </p>
      );
    case 'background':
      return (
        <p>
          {part.name} {part.exerciseCount} - {part.description} (background: {part.backgroundMaterial})
        </p>
      );
    case 'special':
      return (
        <p>
          {part.name} {part.exerciseCount} - {part.description} (requirements: {part.requirements.join(',')})
        </p>
      );
    default:
      return <p />;
  }
};

const Content: React.FC<{ parts: CoursePart[] }> = ({ parts }) => (
  <div>
    {parts.map((p, i) => (
      <Part key={i} part={p} />
    ))}
  </div>
);

const Total: React.FC<{ parts: CoursePart[] }> = ({ parts }) => {
  const total = parts.reduce((s, p) => s + p.exerciseCount, 0);
  return <p>Number of exercises {total}</p>;
};

const CourseApp: React.FC = () => {
  const courseName = 'Half Stack application development';
  const courseParts: CoursePart[] = [
    {
      name: 'Fundamentals',
      exerciseCount: 10,
      description: 'This is an awesome course part',
      kind: 'basic',
    },
    {
      name: 'Using props to pass data',
      exerciseCount: 7,
      groupProjectCount: 3,
      kind: 'group',
    },
    {
      name: 'Basics of type Narrowing',
      exerciseCount: 7,
      description: 'How to go from unknown to string',
      kind: 'basic',
    },
    {
      name: 'Deeper type usage',
      exerciseCount: 14,
      description: 'Confusing description',
      backgroundMaterial: 'https://type-level-typescript.com/template-literal-types',
      kind: 'background',
    },
    {
      name: 'Backend development',
      exerciseCount: 21,
      description: 'Typing the backend',
      requirements: ['nodejs', 'jest'],
      kind: 'special',
    },
  ];

  return (
    <div>
      <Header name={courseName} />
      <Content parts={courseParts} />
      <Total parts={courseParts} />
    </div>
  );
};

export default CourseApp;

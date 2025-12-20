import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import usersService from '../services/users';

const User = () => {
  const [user, setUser] = useState(null);
  const id = useParams().id;

  useEffect(() => {
    usersService.getAll().then((users) => setUser(users.find((u) => u.id === id)));
  }, [id]);

  if (!user) return <div>user not found</div>;

  return (
    <div>
      <h2>{user.username}</h2>
      <h3>added blogs</h3>
      <ul>
        {user.blogs &&
          user.blogs.map((b) => (
            <li key={b.id}>
              <Link to={`/blogs/${b.id}`}>{b.title}</Link>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default User;

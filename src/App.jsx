import './App.css';
import Users from './Components/Users';

const usersPromise = fetch('http://localhost:3000/users').then((res) =>
  res.json()
);

function App() {
  return (
    <>
      <h1>User Management</h1>
      <div>
        <Users usersPromise={usersPromise} />
      </div>
    </>
  );
}

export default App;

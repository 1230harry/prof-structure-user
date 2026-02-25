// import { useEffect, useState } from "react";
// import Header from "./components/Header";
// import SearchBar from "./components/SearchBar";
// import UserList from "./components/UserList";

// function App() {
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [darkMode, setDarkMode] = useState(false);

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(
//         "https://jsonplaceholder.typicode.com/users",
//       );
//       const data = await response.json();
//       setUsers(data);
//     } catch (error) {
//       console.error(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   const filteredUsers = users.filter((user) =>
//     user.name.toLowerCase().includes(search.toLowerCase()),
//   );

//   return (
//     <div className={darkMode ? "dark" : ""}>
//       <Header
//         darkMode={darkMode}
//         toggleDarkMode={() => setDarkMode(!darkMode)}
//       />

//       <SearchBar
//         search={search}
//         setSearch={setSearch}
//         reloadUsers={fetchUsers}
//       />

//       <UserList users={filteredUsers} loading={loading} />
//     </div>
//   );
// }

// export default App;

// Refactored to use React Router and separate pages/components for better structure and maintainability.
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Users from "./pages/Users";
import About from "./pages/About";
import UserDetail from "./pages/UserDetail";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import { useState } from "react";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div>
      <nav>
        <Link to="/">Home</Link> | <Link to="/users">Users</Link> |{" "}
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/users"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <Users />
            </ProtectedRoute>
          }
        />
        <Route
          path="/login"
          element={<Login setIsAuthenticated={setIsAuthenticated} />}
        />
        <Route path="/about" element={<About />} />
        <Route path="/users/:id" element={<UserDetail />} />
      </Routes>
    </div>
  );
}

export default App;

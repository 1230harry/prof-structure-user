// custom hook to fetch users from API
// import { useEffect, useState } from "react";

// export function useFetchUsers() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);

//   const fetchUsers = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch(
//         "https://jsonplaceholder.typicode.com/users",
//       );
//       const data = await response.json();
//       setUsers(data);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   return { users, loading, fetchUsers };
// }

// This hook can be imported and used in any component to get the list of users
//  and loading state, as well as a function to refetch the users when needed.

// after using this code, Now Inside Users.jsx, we can import and use this hook like this:

// import { useFetchUsers } from "../hooks/useFetchUsers";
// const { users, loading, fetchUsers } = useFetchUsers();

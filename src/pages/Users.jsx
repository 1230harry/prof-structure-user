import { useEffect, useState } from "react";
import UserList from "../components/UserList";
import SearchBar from "../components/SearchBar";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <>
      <SearchBar
        search={search}
        setSearch={setSearch}
        reloadUsers={fetchUsers}
      />
      <UserList users={filteredUsers} loading={loading} />
    </>
  );
}

export default Users;

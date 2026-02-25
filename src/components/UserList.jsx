import UserCard from "./UserCard";

function UserList({ users, loading }) {
  if (loading) {
    return <p>Loading users...</p>;
  }

  return (
    <div id="userList">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}

export default UserList;

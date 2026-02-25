import { Link } from "react-router-dom";

function UserCard({ user }) {
  return (
    <li>
      <Link to={`/users/${user.id}`}>
        <strong>{user.name}</strong>
      </Link>
      <br />
      {user.email}
      <br />
      {user.address.city}
      <br />
      {user.phone}
    </li>
  );
}

export default UserCard;

//  Receives props
//  No business logic
//  Pure UI component

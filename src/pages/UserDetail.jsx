import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
      );
      const data = await response.json();
      setUser(data);
    };

    fetchUser();
  }, [id]);

  if (!user) return <p>Loading user...</p>;

  return (
    <div>
      <button onClick={() => navigate("/users")}>Back</button>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>City: {user.address.city}</p>
      <p>Phone: {user.phone}</p>
    </div>
  );
}

export default UserDetail;

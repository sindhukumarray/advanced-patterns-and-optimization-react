import { useUser } from "../context/UserContext";

function Profile() {
  const { user, setUser } = useUser();

  const changeUser = () => {
    setUser({
      name: "Alex",
      age: 25,
    });
  };

  return (
    <div>
      <h3>{user.name}</h3>

      <button onClick={changeUser}>
        Change User
      </button>
    </div>
  );
}

export default Profile;
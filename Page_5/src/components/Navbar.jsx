import { useUser } from "../context/UserContext";

function Navbar() {
  const { user } = useUser();

  return (
    <nav>
      <h2>
        Welcome {user.name}
      </h2>
    </nav>
  );
}

export default Navbar;
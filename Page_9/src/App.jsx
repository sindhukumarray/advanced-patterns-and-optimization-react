// Import lazy and Suspense from React
import { lazy, Suspense } from "react";

// Import routing components
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

// Lazy load Home component
// Home code tabhi download hoga jab route visit hoga
const Home = lazy(() => import("./pages/Home"));

// Lazy load Profile component
// Profile code bhi tabhi download hoga jab user Profile page open karega
const Profile = lazy(() => import("./pages/Profile"));

function App() {
  return (
    <BrowserRouter>

      {/* Navigation Links */}
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/profile">Profile</Link>
      </nav>

      <hr />

      {/* Suspense loading state handle karega */}
      <Suspense fallback={<h2>Loading Page...</h2>}>

        <Routes>

          {/* Home Route */}
          <Route path="/" element={<Home />} />

          {/* Profile Route */}
          <Route path="/profile" element={<Profile />} />

        </Routes>

      </Suspense>

    </BrowserRouter>
  );
}

export default App;
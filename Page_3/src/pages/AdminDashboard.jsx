import DashboardLayout from "../components/DashboardLayout";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

function AdminDashboard() {

  return (

    <DashboardLayout

      sidebar={<Sidebar />}

      main={
        <div>
          <h1>Admin Dashboard</h1>

          <p>Total Students : 500</p>

          <p>Present Today : 420</p>
        </div>
      }

      footer={<Footer />}

    />

  );
}

export default AdminDashboard;
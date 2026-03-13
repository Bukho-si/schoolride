import { Routes, Route } from "react-router-dom";

// Landing
import LandingPage from "./pages/LandingPage";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminDrivers from "./pages/admin/AdminDrivers";
import AdminVehicles from "./pages/admin/AdminVehicles";
import AdminKids from "./pages/admin/AdminKids";
import AdminParents from "./pages/admin/AdminParents";
import AdminRoutes from "./pages/admin/AdminRoutes";
import AdminTracking from "./pages/admin/AdminTracking";
import AdminNotifications from "./pages/admin/AdminNotifications";

// School
import SchoolDashboard from "./pages/school/SchoolDashboard";
import SchoolBellTimes from "./pages/school/SchoolBellTimes";
import SchoolAnnouncements from "./pages/school/SchoolAnnouncements";
import SchoolParents from "./pages/school/SchoolParents";
import SchoolTransportRequests from "./pages/school/SchoolTransportRequests";
import SchoolDrivers from "./pages/school/SchoolDrivers";

// Driver
import DriverDashboard from "./pages/driver/DriverDashboard";
import DriverRouteMap from "./pages/driver/DriverRouteMap";
import DriverPickupList from "./pages/driver/DriverPickupList";
import DriverPickupConfirm from "./pages/driver/DriverPickupConfirm";
import DriverDropoffConfirm from "./pages/driver/DriverDropoffConfirm";
import DriverUpdatePickup from "./pages/driver/DriverUpdatePickup";
import DriverNotifications from "./pages/driver/DriverNotifications";
import DriverTransportRequests from "./pages/driver/DriverTransportRequests";

// Parent
import ParentDashboard from "./pages/parent/ParentDashboard";
import ParentKidsList from "./pages/parent/ParentKidsList";
import ParentAddChild from "./pages/parent/ParentAddChild";
import ParentAddSchool from "./pages/parent/ParentAddSchool";
import ParentContact from "./pages/parent/ParentContact";
import ParentUpdatePickup from "./pages/parent/ParentUpdatePickup";
import ParentTrackVehicle from "./pages/parent/ParentTrackVehicle";
import ParentNotifications from "./pages/parent/ParentNotifications";
import ParentFindDriver from "./pages/parent/ParentFindDriver";
import ParentTransportRequest from "./pages/parent/ParentTransportRequest";

function App() {
  return (
    <Routes>

      {/* Landing */}
      <Route path="/" element={<LandingPage />} />

      {/* Admin */}
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/admin/drivers" element={<AdminDrivers />} />
      <Route path="/admin/vehicles" element={<AdminVehicles />} />
      <Route path="/admin/kids" element={<AdminKids />} />
      <Route path="/admin/parents" element={<AdminParents />} />
      <Route path="/admin/routes" element={<AdminRoutes />} />
      <Route path="/admin/tracking" element={<AdminTracking />} />
      <Route path="/admin/notifications" element={<AdminNotifications />} />

      {/* School */}
      <Route path="/school" element={<SchoolDashboard />} />
      <Route path="/school/bell-times" element={<SchoolBellTimes />} />
      <Route path="/school/announcements" element={<SchoolAnnouncements />} />
      <Route path="/school/parents" element={<SchoolParents />} />
      <Route path="/school/transport-requests" element={<SchoolTransportRequests />} />
      <Route path="/school/drivers" element={<SchoolDrivers />} />

      {/* Driver */}
      <Route path="/driver" element={<DriverDashboard />} />
      <Route path="/driver/route-map" element={<DriverRouteMap />} />
      <Route path="/driver/pickup-list" element={<DriverPickupList />} />
      <Route path="/driver/pickup-confirm" element={<DriverPickupConfirm />} />
      <Route path="/driver/dropoff-confirm" element={<DriverDropoffConfirm />} />
      <Route path="/driver/update-pickup" element={<DriverUpdatePickup />} />
      <Route path="/driver/notifications" element={<DriverNotifications />} />
      <Route path="/driver/transport-requests" element={<DriverTransportRequests />} />

      {/* Parent */}
      <Route path="/parent" element={<ParentDashboard />} />
      <Route path="/parent/kids" element={<ParentKidsList />} />
      <Route path="/parent/add-child" element={<ParentAddChild />} />
      <Route path="/parent/add-school" element={<ParentAddSchool />} />
      <Route path="/parent/contact" element={<ParentContact />} />
      <Route path="/parent/update-pickup" element={<ParentUpdatePickup />} />
      <Route path="/parent/track" element={<ParentTrackVehicle />} />
      <Route path="/parent/notifications" element={<ParentNotifications />} />
      <Route path="/parent/find-driver" element={<ParentFindDriver />} />
      <Route path="/parent/transport-request" element={<ParentTransportRequest />} />

      {/* Catch Unknown Routes */}
      <Route path="*" element={<LandingPage />} />

    </Routes>
  );
}

export default App;
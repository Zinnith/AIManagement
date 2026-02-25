import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import store, { persistor } from "./Redux/Store.js";

import Dashboard from "./Dashboard";
import DashboardA from "./Dashboard-admin.js";
import DashboardS from "./Dashboard-Super.js";
import DashboardM from "./Dashboard-management.js";
import Stock from "./Stock.js";
import Stock2 from "./Stock2.js";
import Maintenance from "./Maintenance.js";
import Report from "./Report.js";
import News from "./News.js";
import Profile from "./Profile.js";
import Loginpage from "./Loginpage.js";
import EndUser from "./EndUser.js";
import Container from "./Redux/Container.js";
import Ticket from "./Ticket.js";
import Notification from "./Notification.js";
import Calender from "./Calender.js";
import Notification_setting from "./Notification_setting.js";
import Departments from "./Departments/Departments.js";
import Filepage from "./Filepage.js";
import Services from "./Services.js";
import Po from "./PO.js";

/* ✅ AI ASSIST PAGE */
import AiAssist from "./pages/AiAssist"; // adjust path if needed

import "./App.css";

function App() {
  return (
    <div className="App">
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <BrowserRouter>
            <Routes>

              {/* AUTH */}
              <Route path="/" element={<Loginpage />} />

              {/* DASHBOARDS */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard-admin" element={<DashboardA />} />
              <Route path="/dashboard-super" element={<DashboardS />} />
              <Route path="/dashboard-management" element={<DashboardM />} />

              {/* AI ASSIST */}
              <Route path="/ai-assist" element={<AiAssist />} />

              {/* MODULES */}
              <Route path="/enduser" element={<EndUser />} />
              <Route path="/stock" element={<Stock />} />
              <Route path="/stock2" element={<Stock2 />} />
              <Route path="/maintenance" element={<Maintenance />} />
              <Route path="/report" element={<Report />} />
              <Route path="/news" element={<News />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/ticket" element={<Ticket />} />
              <Route path="/notification" element={<Notification />} />
              <Route path="/purchase-order" element={<Po />} />
              <Route path="/calender" element={<Calender />} />
              <Route path="/noti_setting" element={<Notification_setting />} />

              {/* DYNAMIC ROUTES */}
              <Route path="/filepage/:heading/:folder_name" element={<Filepage />} />
              <Route path="/services/:heading" element={<Services />} />
              <Route path="/departments/:heading" element={<Departments />} />

              {/* REDUX TEST / UTIL */}
              <Route path="/container" element={<Container />} />

            </Routes>
          </BrowserRouter>
        </PersistGate>
      </Provider>
    </div>
  );
}

export default App;
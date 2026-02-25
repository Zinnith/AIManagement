import './Dash.css';
import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Menu, User, Bell } from "lucide-react";
import { AiOutlineSetting } from "react-icons/ai";
import Image1 from './assets/Nav2.jpg';
import Image2 from './assets/Sat1.jpg';
import Image3 from './assets/Sat3.jpg';
import Image4 from './assets/Sat4.jpg';
import Image5 from './assets/Sat2.jpg';

import Ticket from "./assets/ticket.png";
import AIIcon from "./assets/ai.png";

const images = [Image1, Image2, Image3, Image4, Image5];


const notifications = [
  { id: 1, text: "You have upcoming activities due", time: "26 days ago" },
  { id: 2, text: "Maintenance task completed", time: "3 days ago" },
  { id: 3, text: "New request received", time: "1 hour ago" }
];

const DashboardA = () => {
  const navigate = useNavigate();
  const selector = useSelector(state => state);
  

  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  

  const cardData = [
    { label: "Employees", count: "500+" },
    { label: "Laptops", count: "100+" },
    { label: "Desktops", count: "130+" },
    { label: "Onshore", count: "150+" },
    { label: "Offshore", count: "15+" },
  ];

  /* Navigation handlers */
  const handleHome = () => navigate('/dashboard-admin');
  const handleStock = () => navigate('/stock');
  const handleMain = () => navigate('/maintenance');
  const handleReport = () => navigate('/report');
  const handleProfile = () => navigate('/profile');
  const ticket = () => navigate('/ticket');
  const news = () => navigate('/news');
  const logout = () => navigate('/');
  const aiAssist = () => navigate('/ai-assist');
  const noti_setting = () => navigate('/noti_setting');
  const noti = () => navigate('/notification');

  /* Image Slider */
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">

      {/* HEADER */}
      <header className="header">
        <div className="left-section">
          <Menu size={28} onClick={() => setMenuOpen(!menuOpen)} />
          <div className="logo-wrapper"><p>IMT</p></div>
        </div>

        <nav className="nav">
          <button className="nav-link" onClick={handleHome}>Home</button>
          <button className="nav-link" onClick={handleStock}>Stocks</button>
          {selector.userDetails.dept !== 'CSE' && selector.userDetails.dept !== 'ECE' &&
          <button className="nav-link" onClick={handleMain}>Documents</button>}
          <button className="nav-link" onClick={handleReport}>Report</button>
        </nav>

        <div className="right-section">
          <Bell size={26} onClick={() => setNotificationsOpen(!notificationsOpen)} />
          <User size={26} onClick={() => setProfileOpen(!profileOpen)} />
        </div>

        {/* Notification Popup */}
        {notificationsOpen && (
          <div className="notification-popup">
            <div className="notification-header">
              <h3>Notifications</h3>
              <AiOutlineSetting onClick={noti_setting} />
            </div>
            {notifications.map(n => (
              <div key={n.id} className="notification-item">
                <p>{n.text}</p>
                <span>{n.time}</span>
              </div>
            ))}
            <button onClick={noti}>See all</button>
          </div>
        )}

        {/* Profile Popup */}
        {profileOpen && (
          <div className="profile-popup">
            <button onClick={handleHome}>Dashboard</button>
            <button onClick={handleProfile}>Profile</button>
            <button onClick={news}>News</button>
            <button onClick={logout}>Logout</button>
          </div>
        )}
      </header>

      {/* MAIN */}
      <main className="main-content-dash">

        {/* Background + Stats */}
        <div
          className="Back-Container-dash"
          style={{ backgroundImage: `url(${images[currentImageIndex]})` }}
        >
          <div className="overview-cards-dash">
            {cardData.map((item, index) => (
              <div key={index} className="card-dash">
                <div className="card-number-dash">{item.count}</div>
                <div className="card-label-dash">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* CONTENT SECTIONS */}
        <div className="content-sections-dash">

          {/* NEWS */}
          <section className="news-section-dash">
            <h2 className="section-title-dash">News Update</h2>
            {["ISMS Audit 2026", "IT Infrastructure Update", "Client Visiting"].map((n, i) => (
              <div key={i} className="news-item-dash">
                <h3>{n}</h3>
                <span>View More</span>
              </div>
            ))}
          </section>

          {/* AI ASSIST */}
          <section className="ticket-section-dash">
  <h2 className="section-title-dash">AI Assist</h2>

  <div className="ai-image-center">
    <img
      src={AIIcon}
      alt="AI Assist"
      width="120"
      onClick={aiAssist}
      style={{ cursor: "pointer" }}
    />
  </div>

  <button className="raise-dash" onClick={aiAssist}>
    Try AI Assist
  </button>
</section>

          {/* TICKET */}
          <section className="ticket-section-dash">
            <h2 className="section-title-dash">Ticket Raising</h2>
            <img src={Ticket} alt="Ticket" width="200" />
            <button className="raise-ticket" onClick={ticket}>
              Raise a Ticket
            </button>
          </section>

        </div>
      </main>

      {/* FOOTER */}
      <footer className="footer-admin">
        <div>
          <h3>Contact Us</h3>
          <p>+123 567 890</p>
          <p>support@multinational.co</p>
        </div>
        <div>
          <h3>Office Hours</h3>
          <p>Mon–Fri: 9:00 AM – 5:00 PM</p>
        </div>
      </footer>

      {/* ========== FLOATING BUTTON - BOTTOM RIGHT ========== */}
      <button 
        className="floating-btn-bottom-right" 
        onClick={aiAssist}
        aria-label="Chat support"
        title="Need help? Chat with us"
      >
        💬
      </button>

    </div>
  );
};

export default DashboardA;
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS } from 'chart.js/auto';
import { motion } from 'framer-motion';
import 'bootstrap/dist/css/bootstrap.min.css';

const CryptoCard = () => {
  const [prices, setPrices] = useState({ bitcoin: {}, ethereum: {} });

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await axios.get(
          'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd'
        );
        setPrices(response.data);
      } catch (error) {
        console.error('Error fetching crypto prices:', error);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className="card shadow-lg"
      style={styles.card}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <div className="card-body">
        <h2 className="card-title text-center">💰 Total Sales</h2>
        <p className="card-text text-center">₹{prices.bitcoin.usd || '...'}</p>
        <p className="card-text text-center">This Month: ₹{prices.ethereum.usd || '...'}</p>
      </div>
    </motion.div>
  );
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const chartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue (in ₹)',
        data: [12000, 15000, 18000, 22000, 27000, 30000],
        borderColor: '#00FFCC',
        backgroundColor: 'rgba(0, 255, 204, 0.2)',
        fill: true,
        tension: 0.3,
      },
    ],
  };

  const handleLogout = () => {
    window.location.href = '/';  // Redirect to the home page on logout
  };

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div style={dashboardStyles.wrapper}>
      <motion.div
        style={{ ...dashboardStyles.sidebar, width: isSidebarOpen ? '250px' : '0' }}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1 style={dashboardStyles.brand}>Dashboard</h1>

        <nav className='mb-4'>
          <ul style={dashboardStyles.navList}>
            {['Overview', 'Markets', 'Insights', 'Settings'].map((tab) => (
              <li
                key={tab}
                style={{
                  ...dashboardStyles.navItem,
                  backgroundColor: activeTab === tab ? '#e0e0e0' : 'transparent',
                }}
                onClick={() => setActiveTab(tab)}
              >
                <a href="#" style={dashboardStyles.navLink}>{tab}</a>
              </li>
            ))}
          </ul>
        </nav>

        <button onClick={handleLogout} style={dashboardStyles.logoutButton}>Logout</button>
      </motion.div>

      <div style={dashboardStyles.mainContent}>
        <motion.div
          style={dashboardStyles.navbar}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className='ml-4'>Welcome Back Admin!</h2>
        </motion.div>

        <div style={dashboardStyles.cardsGrid} className="container">
          {activeTab === 'Overview' && (
            <>
              <div className="row">
                <div className="col-md-6 col-lg-3 mb-4">
                  <CryptoCard />
                </div>
                <div className="col-md-6 col-lg-3 mb-4">
                  <motion.div
                    className="card shadow-lg"
                    style={styles.card}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="card-body">
                      <h3 className="card-title">👥 New Customers</h3>
                      <p className="card-text">+215 this month</p>
                    </div>
                  </motion.div>
                </div>

                <div className="col-md-6 col-lg-3 mb-4">
                  <motion.div
                    className="card shadow-lg"
                    style={styles.card}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="card-body">
                      <h3 className="card-title">📦 Pending Orders</h3>
                      <p className="card-text">34 orders pending</p>
                    </div>
                  </motion.div>
                </div>

                <div className="col-md-6 col-lg-3 mb-4">
                  <motion.div
                    className="card shadow-lg"
                    style={styles.card}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="card-body">
                      <h3 className="card-title">🔔 Active Subscriptions</h3>
                      <p className="card-text">1,023 active users</p>
                    </div>
                  </motion.div>
                </div>

                <div className="col-md-12 col-lg-12 mb-4">
                  <motion.div
                    className="card shadow-lg"
                    style={{ ...styles.card, width: '100%' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="card-body">
                      <h2 className="card-title">📈 Monthly Revenue</h2>
                      <Line data={chartData} />
                    </div>
                  </motion.div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'Markets' && (
            <motion.div
              className="card shadow-lg"
              style={{ ...styles.card, width: '100%' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="card-body">
                <p className="card-text">Here you can see market trends and data for various cryptocurrencies.</p>
                <ul className="list-unstyled">
                  <li>Bitcoin - $45,000</li>
                  <li>Ethereum - $3,200</li>
                  <li>Ripple - $1.2</li>
                  <li>Litecoin - $150</li>
                  <li>Dogecoin - $0.65</li>
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === 'Insights' && (
            <motion.div
              className="card shadow-lg"
              style={{ ...styles.card, width: '100%' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="card-body">
                <p className="card-text">Explore insights into user behavior, growth patterns, and other key metrics.</p>
                <ul className="list-unstyled">
                  <li>95% of users are on mobile devices.</li>
                  <li>30% growth in the last quarter.</li>
                  <li>Top 5 countries: USA, India, Brazil, UK, Japan.</li>
                  <li>Average session time: 4 minutes.</li>
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === 'Settings' && (
            <motion.div
              className="card shadow-lg"
              style={{ ...styles.card, width: '100%' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="card-body">
                <p className="card-text">Adjust your profile settings, preferences, and app configurations.</p>
                <ul className="list-unstyled">
                  <li>Email Notifications - Enabled</li>
                  <li>Dark Mode - Disabled</li>
                  <li>Language - English</li>
                  <li>Currency - INR</li>
                  <li>2FA - Enabled</li>
                </ul>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    borderRadius: '15px',
    padding: '20px',
    background: '#f0f0f0',
    color: '#333',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  cardHeader: {
    fontSize: '1.5rem',
    marginBottom: '10px',
    color: '#333',
  },
  cardContent: {
    fontSize: '1.3rem',
    color: '#555',
  },
};

const dashboardStyles = {
  wrapper: {
    display: 'flex',
    backgroundColor: '#ffffff',
    minHeight: '100vh',
    fontFamily: 'Segoe UI, sans-serif',
    flexDirection: 'column',
    overflow: 'hidden',
    position: 'relative',
  },
  sidebar: {
    backgroundColor: '#f4f4f4',
    color: '#333',
    padding: '30px 20px',
    boxShadow: '4px 0 20px rgba(0,0,0,0.1)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    position: 'fixed',
    top: 0,
    left: 0,
    height: '100%',
    zIndex: 1000,
    transition: 'width 0.3s ease',
  },
  brand: {
    fontSize: '2rem',
    textAlign: 'center',
    marginRight: '2px',
    color: '#333',
  },
  navList: {
    listStyle: 'none',
    marginBottom: '20px',
    padding: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    fontSize: '1.2rem',
  },
  navItem: {
    cursor: 'pointer',
    padding: '10px 15px',
    borderRadius: '8px',
    transition: 'background 0.3s',
  },
  navLink: {
    color: '#333',
    textDecoration: 'none',
  },
  logoutButton: {
    backgroundColor: '#ff4d4d',
    color: '#fff',
    border: 'none',
    padding: '10px 20px',
    marginTop: '20px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '1.2rem',
  },
  mainContent: {
    flex: 1,
    marginLeft: '250px',
    padding: '30px',
    transition: 'margin-left 0.3s',
  },
  navbar: {
    backgroundColor: '#00ffcc',
    padding: '20px',
    color: '#fff',
    textAlign: 'center',
  },
  cardsGrid: {
    marginTop: '30px',
  },
};

export default Dashboard;

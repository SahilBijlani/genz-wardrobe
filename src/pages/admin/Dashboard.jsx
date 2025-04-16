import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS } from 'chart.js/auto';
import { motion } from 'framer-motion';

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
      style={styles.card}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <h2 style={styles.cardHeader}>💰 Total Sales</h2>
      <p style={styles.cardContent}>₹{prices.bitcoin.usd || '...'}</p>
      <p style={styles.cardContent}>This Month: ₹{prices.ethereum.usd || '...'}</p>
    </motion.div>
  );
};

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('Overview');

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
    alert('Logging out...');
    // Add logout logic here
  };

  return (
    <div style={dashboardStyles.wrapper}>
      <motion.div
        style={dashboardStyles.sidebar}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <h1 style={dashboardStyles.brand}>Hello Admin!</h1>
        
        <div style={dashboardStyles.profileSection}>
          <img
            src="https://via.placeholder.com/100"
            alt="Profile"
            style={dashboardStyles.profileImg}
          />
          <p style={dashboardStyles.profileName}>Admin Name</p>
        </div>

        <nav>
          <ul style={dashboardStyles.navList}>
            {['Overview', 'Markets', 'Insights', 'Settings'].map((tab) => (
              <li
                key={tab}
                style={{
                  ...dashboardStyles.navItem,
                  backgroundColor: activeTab === tab ? '#222' : 'transparent',
                }}
                onClick={() => setActiveTab(tab)}
              >
                <a href="#" style={dashboardStyles.navLink}>{tab}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div style={dashboardStyles.statsSection}>
          <h3 style={dashboardStyles.sectionTitle}>Quick Stats</h3>
          <ul style={dashboardStyles.statsList}>
            <li>Sales: ₹1,200,000</li>
            <li>Orders: 500+</li>
            <li>Subscriptions: 1,000+</li>
          </ul>
        </div>

        <button onClick={handleLogout} style={dashboardStyles.logoutButton}>Logout</button>
      </motion.div>

      <div style={dashboardStyles.mainContent}>
        <motion.div
          style={dashboardStyles.navbar}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className='ml-4'>Welcome Back!</h2>
        </motion.div>

        <div style={dashboardStyles.cardsGrid}>
          {activeTab === 'Overview' && (
            <>
              <CryptoCard />

              <motion.div style={styles.card} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
                <h3 style={styles.cardHeader}>👥 New Customers</h3>
                <p style={styles.cardContent}>+215 this month</p>
              </motion.div>

              <motion.div style={styles.card} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }}>
                <h3 style={styles.cardHeader}>📦 Pending Orders</h3>
                <p style={styles.cardContent}>34 orders pending</p>
              </motion.div>

              <motion.div style={styles.card} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }}>
                <h3 style={styles.cardHeader}>🔔 Active Subscriptions</h3>
                <p style={styles.cardContent}>1,023 active users</p>
              </motion.div>

              <motion.div
                style={{ ...styles.card, width: '100%' }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <h2 style={styles.cardHeader}>📈 Monthly Revenue</h2>
                <Line data={chartData} />
              </motion.div>
            </>
          )}

          {activeTab !== 'Overview' && (
            <motion.div
              style={{ ...styles.card, width: '100%' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <h2 style={styles.cardHeader}>{activeTab} Content</h2>
              <p style={styles.cardContent}>This section is under construction.</p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  card: {
    background: 'linear-gradient(145deg, #1f1f1f, #2a2a2a)',
    borderRadius: '15px',
    padding: '20px',
    width: '300px',
    color: '#fff',
    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
    textAlign: 'center',
  },
  cardHeader: {
    fontSize: '1.5rem',
    marginBottom: '10px',
  },
  cardContent: {
    fontSize: '1.3rem',
  },
};

const dashboardStyles = {
  wrapper: {
    display: 'flex',
    backgroundColor: '#0a0a0a',
    minHeight: '100vh',
    fontFamily: 'Segoe UI, sans-serif',
  },
  sidebar: {
    width: '250px',
    backgroundColor: '#111',
    color: '#fff',
    padding: '30px 20px',
    boxShadow: '4px 0 20px rgba(0,0,0,0.5)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  brand: {
    fontSize: '2rem',
    marginBottom: '40px',
    textAlign: 'center',
  },
  profileSection: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  profileImg: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    marginBottom: '10px',
  },
  profileName: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
  },
  navList: {
    listStyle: 'none',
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
    color: '#fff',
    textDecoration: 'none',
  },
  statsSection: {
    marginTop: '40px',
  },
  sectionTitle: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  statsList: {
    listStyle: 'none',
    padding: 0,
    fontSize: '1.1rem',
    marginBottom: '20px',
  },
  statsListItem: {
    marginBottom: '10px',
  },
  logoutButton: {
    backgroundColor: '#f44336',
    color: '#fff',
    padding: '10px 15px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    width: '100%',
    marginTop: '20px',
    fontSize: '1rem',
  },
  navbar: {
    backgroundColor: '#333',
    padding: '15px 30px',
    color: '#fff',
    marginBottom: '20px',
  },
  cardsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px',
    padding: '20px',
  },
  mainContent: {
    flex: 1,
    padding: '20px',
    backgroundColor: '#1f1f1f',
  },
};

export default Dashboard;


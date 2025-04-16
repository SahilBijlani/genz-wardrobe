import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const CryptoCard = () => {
  const [prices, setPrices] = useState(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await axios.get(
          'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true'
        );
        setPrices(response.data);
      } catch (error) {
        console.error('Error fetching crypto prices:', error);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 60000); // auto-refresh every 60s
    return () => clearInterval(interval);
  }, []);

  if (!prices) return <p style={{ color: 'white' }}>Loading prices...</p>;

  const coins = [
    { id: 'bitcoin', name: 'Bitcoin', icon: '🟠' },
    { id: 'ethereum', name: 'Ethereum', icon: '🟣' },
  ];

  const formatCurrency = (value) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(value);

  const formatChange = (value) => {
    const isPositive = value >= 0;
    return (
      <span style={{ color: isPositive ? '#00e676' : '#ff1744', fontWeight: 'bold' }}>
        {isPositive ? '↑' : '↓'} {value.toFixed(2)}%
      </span>
    );
  };

  return (
    <div style={containerStyles}>
      {coins.map((coin, index) => (
        <motion.div
          key={coin.id}
          style={styles.card}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2 }}
        >
          <h2 style={styles.cardHeader}>
            {coin.icon} {coin.name}
          </h2>
          <p style={styles.cardContent}>
            Current Price: {formatCurrency(prices[coin.id].usd)}
          </p>
          <p style={styles.cardContent}>
            24h Change: {formatChange(prices[coin.id].usd_24h_change)}
          </p>
        </motion.div>
      ))}
    </div>
  );
};

const containerStyles = {
  display: 'flex',
  gap: '20px',
  flexWrap: 'wrap',
  justifyContent: 'center',
  marginBottom: '20px',
};

const styles = {
  card: {
    backgroundColor: '#1e1e1e',
    borderRadius: '12px',
    padding: '20px',
    width: '280px',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.4)',
    textAlign: 'center',
    color: '#fff',
    transition: 'transform 0.3s ease',
  },
  cardHeader: {
    fontSize: '1.5rem',
    marginBottom: '12px',
  },
  cardContent: {
    fontSize: '1.2rem',
    marginBottom: '8px',
  },
};

export default CryptoCard;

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
  const [coupons, setCoupons] = useState([
    {
      id: '1',
      code: 'SUMMER25',
      discount: 25,
      expiry: '2023-12-31',
      minPurchase: 1000,
      maxUses: 100,
      usedCount: 42,
      isActive: true,
      isFeatured: true
    },
    {
      id: '2',
      code: 'WELCOME10',
      discount: 10,
      expiry: '2023-10-15',
      minPurchase: 0,
      maxUses: null,
      usedCount: 87,
      isActive: false,
      isFeatured: false
    }
  ]);

  const [coupon, setCoupon] = useState({
    id: '',
    code: '',
    discount: '',
    expiry: '',
    minPurchase: '',
    maxUses: '',
    isActive: true
  });

  const [editingCoupon, setEditingCoupon] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  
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

  const filteredCoupons = coupons.filter(c => 
  c.code.toLowerCase().includes(searchTerm.toLowerCase())
);

// Helper functions
const getStatusText = (coupon) => {
  if (!coupon.isActive) return 'Inactive';
  if (new Date(coupon.expiry) < new Date()) return 'Expired';
  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) return 'Used Up';
  return 'Active';
};

const getStatusBadgeClass = (coupon) => {
  if (!coupon.isActive) return 'bg-secondary';
  if (new Date(coupon.expiry) < new Date()) return 'bg-danger';
  if (coupon.maxUses && coupon.usedCount >= coupon.maxUses) return 'bg-warning text-dark';
  return 'bg-success';
};

// Form handlers
const validateForm = () => {
  const newErrors = {};
  
  if (!coupon.code.trim()) {
    newErrors.code = 'Coupon code is required';
  } else if (!/^[A-Z0-9]+$/.test(coupon.code)) {
    newErrors.code = 'Only letters and numbers allowed';
  }
  
  if (!coupon.discount || isNaN(coupon.discount)) {
    newErrors.discount = 'Discount must be a number';
  } else if (coupon.discount < 1 || coupon.discount > 100) {
    newErrors.discount = 'Discount must be between 1-100%';
  }
  
  if (!coupon.expiry) {
    newErrors.expiry = 'Expiry date is required';
  } else if (new Date(coupon.expiry) < new Date()) {
    newErrors.expiry = 'Expiry date must be in the future';
  }
  
  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};

const handleCouponSubmit = (e) => {
  e.preventDefault();
  
  if (!validateForm()) return;
  
  setIsSubmitting(true);
  
  // Simulate API call
  setTimeout(() => {
    if (editingCoupon) {
      // Update existing coupon
      setCoupons(coupons.map(c => 
        c.id === coupon.id ? coupon : c
      ));
    } else {
      // Add new coupon
      const newCoupon = {
        ...coupon,
        id: Date.now().toString(),
        usedCount: 0,
        isFeatured: false
      };
      setCoupons([...coupons, newCoupon]);
    }
    
    handleResetForm();
    setIsSubmitting(false);
  }, 1000);
};

const handleEditCoupon = (couponToEdit) => {
  setCoupon(couponToEdit);
  setEditingCoupon(true);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const handleDeleteCoupon = (id) => {
  if (window.confirm('Are you sure you want to delete this coupon?')) {
    setCoupons(coupons.filter(c => c.id !== id));
  }
};

const handleResetForm = () => {
  setCoupon({
    id: '',
    code: '',
    discount: '',
    expiry: '',
    minPurchase: '',
    maxUses: '',
    isActive: true
  });
  setEditingCoupon(false);
  setErrors({});
};

const handleCopyCoupon = (code) => {
  navigator.clipboard.writeText(code);
  alert(`Coupon code "${code}" copied to clipboard!`);
};

  const handleLogout = () => {
    window.location.href = '/';  // Redirect to the home page on logout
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
    {['Overview', 'Markets', 'Insights', 'Coupons'].map((tab) => (
      <li
        key={tab}
        style={{
          ...dashboardStyles.navItem,
          backgroundColor: activeTab === tab ? '#e0e0e0' : 'transparent',
        }}
        onClick={() => setActiveTab(tab)}
      >
        <a 
          href="#" 
          style={dashboardStyles.navLink}
          onClick={(e) => e.preventDefault()} // Prevent default anchor behavior
        >
          {tab === 'Coupons' ? (
            <>
              <i className="fas fa-tag me-2"></i> {tab}
            </>
          ) : tab === 'Overview' ? (
            <>
              <i className="fas fa-home me-2"></i> {tab}
            </>
          ) : tab === 'Markets' ? (
            <>
              <i className="fas fa-chart-line me-2"></i> {tab}
            </>
          ) : (
            <>
              <i className="fas fa-lightbulb me-2"></i> {tab}
            </>
          )}
        </a>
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
            className="card shadow-lg market-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="card-body">
              <h3 className="card-title mb-4 text-center">Cryptocurrency Market Overview</h3>
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead className="thead-light">
                    <tr>
                      <th scope="col">Coin</th>
                      <th scope="col">Price (INR)</th>
                      <th scope="col">24h Change</th>
                      <th scope="col">Market Cap</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Bitcoin</td>
                      <td>₹7,226,307.80</td>
                      <td className="text-success">+2.5%</td>
                      <td>₹68.5L Cr</td>
                    </tr>
                    <tr>
                      <td>Ethereum</td>
                      <td>₹135,832.17</td>
                      <td className="text-danger">-1.2%</td>
                      <td>₹13.2L Cr</td>
                    </tr>
                    <tr>
                      <td>Ripple</td>
                      <td>₹177.11</td>
                      <td className="text-success">+0.8%</td>
                      <td>₹1.6L Cr</td>
                    </tr>
                    <tr>
                      <td>Litecoin</td>
                      <td>₹6,447.75</td>
                      <td className="text-warning">+0.5%</td>
                      <td>₹0.6L Cr</td>
                    </tr>
                    <tr>
                      <td>Dogecoin</td>
                      <td>₹13.24</td>
                      <td className="text-danger">-0.3%</td>
                      <td>₹0.4L Cr</td>
                    </tr>
                    <tr>
                      <td>Cardano</td>
                      <td>₹52.49</td>
                      <td className="text-success">+1.0%</td>
                      <td>₹0.5L Cr</td>
                    </tr>
                    <tr>
                      <td>Polkadot</td>
                      <td>₹314.41</td>
                      <td className="text-success">+2.0%</td>
                      <td>₹0.3L Cr</td>
                    </tr>
                    <tr>
                      <td>Solana</td>
                      <td>₹11,421.78</td>
                      <td className="text-danger">-1.5%</td>
                      <td>₹0.9L Cr</td>
                    </tr>
                    <tr>
                      <td>Avalanche</td>
                      <td>₹1,627.28</td>
                      <td className="text-warning">+0.7%</td>
                      <td>₹0.2L Cr</td>
                    </tr>
                    <tr>
                      <td>Chainlink</td>
                      <td>₹1,082.56</td>
                      <td className="text-success">+1.5%</td>
                      <td>₹0.1L Cr</td>
                    </tr>
                    <tr>
                      <td>Shiba Inu</td>
                      <td>₹0.001024</td>
                      <td className="text-danger">-2.0%</td>
                      <td>₹0.04L Cr</td>
                    </tr>
                    <tr>
                      <td>Monero</td>
                      <td>₹18,650.81</td>
                      <td className="text-success">+0.6%</td>
                      <td>₹0.03L Cr</td>
                    </tr>
                    <tr>
                      <td>Stellar</td>
                      <td>₹20.80</td>
                      <td className="text-warning">+0.3%</td>
                      <td>₹0.05L Cr</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            </motion.div>
            )}


           {activeTab === 'Coupons' && (
    <motion.div
      className="card shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="card-body">
        {/* Enhanced Coupon Form */}
        <div className="card mb-4">
          <div className="card-header bg-primary text-white">
            <h4>{editingCoupon ? 'Edit Coupon' : 'Add New Coupon'}</h4>
          </div>
          <div className="card-body">
            <form onSubmit={handleCouponSubmit}>
              <div className="row">
                <div className="col-md-4 mb-3">
                  <label htmlFor="couponCode" className="form-label">Coupon Code *</label>
                  <input 
                    type="text" 
                    className={`form-control ${errors.code && 'is-invalid'}`}
                    id="couponCode" 
                    value={coupon.code}
                    onChange={(e) => setCoupon({...coupon, code: e.target.value.toUpperCase()})}
                    placeholder="e.g. SUMMER20"
                    required
                  />
                  {errors.code && <div className="invalid-feedback">{errors.code}</div>}
                </div>
                
                <div className="col-md-4 mb-3">
                  <label htmlFor="discountValue" className="form-label">Discount Value *</label>
                  <div className="input-group">
                    <input 
                      type="number" 
                      className={`form-control ${errors.discount && 'is-invalid'}`}
                      id="discountValue" 
                      value={coupon.discount}
                      onChange={(e) => setCoupon({...coupon, discount: e.target.value})}
                      placeholder="e.g. 20"
                      min="1"
                      max="100"
                      required
                    />
                    <span className="input-group-text">%</span>
                    {errors.discount && <div className="invalid-feedback">{errors.discount}</div>}
                  </div>
                </div>
                
                <div className="col-md-4 mb-3">
                  <label htmlFor="expiryDate" className="form-label">Expiry Date *</label>
                  <input 
                    type="date" 
                    className={`form-control ${errors.expiry && 'is-invalid'}`}
                    id="expiryDate" 
                    value={coupon.expiry}
                    onChange={(e) => setCoupon({...coupon, expiry: e.target.value})}
                    min={new Date().toISOString().split('T')[0]}
                    required
                  />
                  {errors.expiry && <div className="invalid-feedback">{errors.expiry}</div>}
                </div>
                
                <div className="col-md-6 mb-3">
                  <label htmlFor="minPurchase" className="form-label">Minimum Purchase (₹)</label>
                  <input 
                    type="number" 
                    className="form-control"
                    id="minPurchase" 
                    value={coupon.minPurchase || ''}
                    onChange={(e) => setCoupon({...coupon, minPurchase: e.target.value})}
                    placeholder="No minimum"
                    min="0"
                  />
                </div>
                
                <div className="col-md-6 mb-3">
                  <label htmlFor="maxUses" className="form-label">Maximum Uses</label>
                  <input 
                    type="number" 
                    className="form-control"
                    id="maxUses" 
                    value={coupon.maxUses || ''}
                    onChange={(e) => setCoupon({...coupon, maxUses: e.target.value})}
                    placeholder="Unlimited"
                    min="1"
                  />
                </div>
                
                <div className="col-12 mb-3">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="isActive"
                      checked={coupon.isActive !== false}
                      onChange={(e) => setCoupon({...coupon, isActive: e.target.checked})}
                    />
                    <label className="form-check-label" htmlFor="isActive">
                      Active Coupon
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="d-flex justify-content-between">
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={handleResetForm}
                >
                  Cancel
                </button>
                
                <button 
                  type="submit" 
                  className="btn btn-success"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                      Processing...
                    </>
                  ) : (
                    editingCoupon ? 'Update Coupon' : 'Create Coupon'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

      {/* Enhanced Coupons Table */}
      <div className="card">
        <div className="card-header bg-info text-white d-flex justify-content-between align-items-center">
          <h4>Existing Coupons</h4>
          <div>
            <input 
              type="text" 
              className="form-control form-control-sm" 
              placeholder="Search coupons..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{width: '200px'}}
            />
          </div>
        </div>
        <div className="card-body">
          {coupons.length === 0 ? (
            <div className="text-center py-4">
              <i className="fas fa-tag fa-3x text-muted mb-3"></i>
              <p className="text-muted">No coupons found. Create your first coupon!</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-striped table-hover">
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Discount</th>
                    <th>Expiry</th>
                    <th>Min. Purchase</th>
                    <th>Uses</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCoupons.map((c) => (
                    <tr key={c.id}>
                      <td>
                        <span className="font-monospace">{c.code}</span>
                        {c.isFeatured && (
                          <span className="badge bg-warning ms-2">Featured</span>
                        )}
                      </td>
                      <td>{c.discount}%</td>
                      <td>
                        {new Date(c.expiry).toLocaleDateString()}
                        {new Date(c.expiry) < new Date() && (
                          <i className="fas fa-exclamation-circle text-danger ms-2" title="Expired"></i>
                        )}
                      </td>
                      <td>{c.minPurchase ? `₹${c.minPurchase}` : '-'}</td>
                      <td>
                        {c.usedCount || 0}{c.maxUses ? `/${c.maxUses}` : ''}
                      </td>
                      <td>
                        <span className={`badge ${getStatusBadgeClass(c)}`}>
                          {getStatusText(c)}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="btn btn-sm btn-warning me-2"
                          onClick={() => handleEditCoupon(c)}
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button 
                          className="btn btn-sm btn-danger"
                          onClick={() => handleDeleteCoupon(c.id)}
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                        <button
                          className="btn btn-sm btn-info ms-2"
                          onClick={() => handleCopyCoupon(c.code)}
                          title="Copy to clipboard"
                        >
                          <i className="fas fa-copy"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  </motion.div>
)}

{activeTab === 'Insights' && (
  <motion.div
    className="card shadow-lg market-card"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    style={{ backgroundColor: '#f9f9f9', borderRadius: '12px' }}
  >
    <div className="card-body">
      {/* Title styled like a news headline */}
      <h3 className="card-title mb-4 text-center text-5xl font-extrabold text-blue-800">
        Market Insights: The Latest Trends Shaping Crypto
      </h3>
      
      {/* Subheading styled for news */}
      <h5
        className="ml-3 card-text font-extrabold text-blue-800"
        style={{
          whiteSpace: 'nowrap', // Ensure the text stays in a single line
          overflow: 'hidden',  // Prevent the text from overflowing
          display: 'inline-block',
          animation: 'moveLeft 10s linear infinite',
          marginTop: '30px', // Animation applied here
        }}
      >
        Stay updated with today's recent news!
      </h5>

      {/* Enhanced Insights Table */}
      <table className="table table-striped table-hover mt-5" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr style={{ backgroundColor: '#007bff', color: 'white', borderRadius: '12px' }}>
            <th className="text ml-4">Market Insight</th>
            <th className="text ml-4">Details</th>
          </tr>
        </thead>
        <tbody style={{ fontSize: '16px' }}>
          <tr style={{ backgroundColor: '#f0f8ff' }}>
            <td>📈 Mobile Access</td>
            <td>95% of users access the platform via mobile devices.</td>
          </tr>
          <tr>
            <td>📊 Growth</td>
            <td>30% growth observed in the last quarter.</td>
          </tr>
          <tr style={{ backgroundColor: '#f0f8ff' }}>
            <td>🌍 Top Countries</td>
            <td>USA, India, Brazil, UK, Japan.</td>
          </tr>
          <tr>
            <td>⏱️ Average Session</td>
            <td>Average session duration: 4 minutes.</td>
          </tr>
          <tr style={{ backgroundColor: '#f0f8ff' }}>
            <td>🚀 Investment in Crypto</td>
            <td>14% of users plan to invest in crypto in 2025.</td>
          </tr>
          <tr>
            <td>💱 Stablecoin Adoption</td>
            <td>Stablecoin adoption increasing, disrupting traditional payments.</td>
          </tr>
          <tr style={{ backgroundColor: '#f0f8ff' }}>
            <td>📉 DeFi Growth</td>
            <td>DeFi sector experiencing rapid growth, doubling in 2025.</td>
          </tr>
          <tr>
            <td>🎨 NFT Market</td>
            <td>NFT market projected to reach ₹5 Lakh Crore by 2030.</td>
          </tr>
          <tr style={{ backgroundColor: '#f0f8ff' }}>
            <td>🌐 DeFi Platforms</td>
            <td>20% of users are involved in decentralized finance (DeFi) platforms.</td>
          </tr>
          <tr>
            <td>📉 Ethereum Alternatives</td>
            <td>25% of users have started exploring Ethereum alternatives (Solana, Polkadot, etc.).</td>
          </tr>
          <tr style={{ backgroundColor: '#f0f8ff' }}>
            <td>💹 Staking</td>
            <td>45% of crypto investors use staking to earn passive income.</td>
          </tr>
          <tr>
            <td>📡 Emerging Markets</td>
            <td>Over 50% of cryptocurrency transactions are happening in emerging markets.</td>
          </tr>
          <tr style={{ backgroundColor: '#f0f8ff' }}>
            <td>🛠️ Crypto for Real Purchases</td>
            <td>30% of users are actively using crypto for real-world purchases (e.g., travel, online shopping).</td>
          </tr>
          <tr>
            <td>🔒 Security</td>
            <td>80% of users prioritize security features, such as 2FA, in their crypto transactions.</td>
          </tr>
          <tr style={{ backgroundColor: '#f0f8ff' }}>
            <td>🧑‍🤝‍🧑 Social Trading</td>
            <td>Social trading gaining traction, with 60% of users following influencers on crypto platforms.</td>
          </tr>
          <tr>
            <td>📅 Bitcoin Halving</td>
            <td>Bitcoin halving event expected to cause major market shift in 2024.</td>
          </tr>
        </tbody>
      </table>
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
    backgroundColor: '#4682B4',
    padding: '20px',
    color: '#fff',
    textAlign: 'center',
  },
  cardsGrid: {
    marginTop: '30px',
  },
};

export default Dashboard;

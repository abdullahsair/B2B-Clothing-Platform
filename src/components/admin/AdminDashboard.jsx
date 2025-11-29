import React, { useState, useEffect } from 'react';
import { StatsCards } from './StatsCards';
import { ReportsTable } from './ReportsTable';
import { VendorsTable } from './VendorsTable';
import { RecentOrdersTable } from './RecentOrdersTable';
import { Header } from './Header';
import { Footer } from './Footer';
import { Toast } from './Toast';

// Import original CSS files
import '../../../../css/tokens.css';
import '../../../../css/base.css';
import '../../../../css/components.css';
import '../../../../css/themes.css';

export const AdminDashboard = () => {
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [stats, setStats] = useState({
    revenue: 54210,
    orders: 742,
    vendors: 36,
    refunds: 8
  });
  const [vendors, setVendors] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);

  // Simulate data fetching
  useEffect(() => {
    // In a real app, this would be an API call
    const fetchVendors = async () => {
      try {
        // Simulated vendor data
        const vendorData = [
          { id: 1, name: 'Vendor One', products: 24, rating: 4.5 },
          { id: 2, name: 'Vendor Two', products: 15, rating: 4.2 },
          { id: 3, name: 'Vendor Three', products: 32, rating: 4.7 },
        ];
        setVendors(vendorData);
      } catch (error) {
        showToastMessage('Failed to load vendors');
      }
    };

    const fetchRecentOrders = async () => {
      try {
        // Simulated order data
        const orders = [
          { id: 'ORD-001', date: '2025-11-25', status: 'Delivered', total: 125.99 },
          { id: 'ORD-002', date: '2025-11-24', status: 'Shipped', total: 89.50 },
          { id: 'ORD-003', date: '2025-11-23', status: 'Processing', total: 210.75 },
        ];
        setRecentOrders(orders);
      } catch (error) {
        showToastMessage('Failed to load recent orders');
      }
    };

    fetchVendors();
    fetchRecentOrders();
  }, []);

  const showToastMessage = (message) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleExportCSV = () => {
    const csv = 'metric,value\nTop categories,"Men;Women;Accessories"';
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'report.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToastMessage('Report exported successfully');
  };

  return (
    <>
      {/* <Header /> */}
      <main id="main" className="container section" tabIndex="-1">
        <h1>Admin Dashboard</h1>
        
        <StatsCards stats={stats} />
        
        <div className="chart mt-16" aria-hidden="true"></div>
        
        <h2 className="mt-24">Reports</h2>
        <ReportsTable onExportCSV={handleExportCSV} />
        
        <h2 className="mt-24">Vendors</h2>
        <VendorsTable vendors={vendors} />
        
        <h2 className="mt-24">Recent Orders</h2>
        <RecentOrdersTable orders={recentOrders} />
      </main>
      
      {/* <Footer /> */}
      <Toast show={showToast} message={toastMessage} onClose={() => setShowToast(false)} />
    </>
  );
};

export default AdminDashboard;

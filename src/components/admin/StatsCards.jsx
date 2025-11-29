import React from 'react';

export const StatsCards = ({ stats }) => {
  const statItems = [
    { label: 'Revenue (MTD)', value: `$${stats.revenue.toLocaleString()}` },
    { label: 'Orders', value: stats.orders.toLocaleString() },
    { label: 'Vendors', value: stats.vendors.toLocaleString() },
    { label: 'Refunds', value: stats.refunds.toLocaleString() },
  ];

  return (
    <div className="grid grid-4 mt-16">
      {statItems.map((stat, index) => (
        <div key={index} className="feature">
          <div className="hint">{stat.label}</div>
          <div style={{ fontSize: '24px', fontWeight: 700 }}>{stat.value}</div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;

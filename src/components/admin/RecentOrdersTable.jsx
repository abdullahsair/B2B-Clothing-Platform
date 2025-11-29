import React from 'react';

export const RecentOrdersTable = ({ orders }) => {
  if (orders.length === 0) {
    return <p>No recent orders found.</p>;
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <table className="table" id="adminOrders">
      <thead>
        <tr>
          <th>Order ID</th>
          <th>Date</th>
          <th>Status</th>
          <th>Total</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((order) => (
          <tr key={order.id}>
            <td>{order.id}</td>
            <td>{formatDate(order.date)}</td>
            <td>{order.status}</td>
            <td>${order.total.toFixed(2)}</td>
            <td>
              <a 
                className="btn btn-ghost" 
                href={`#/order-tracking?id=${encodeURIComponent(order.id)}`}
                onClick={(e) => {
                  e.preventDefault();
                  // In a real app, this would navigate to the order tracking page
                  console.log(`Tracking order: ${order.id}`);
                }}
              >
                Track
              </a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default RecentOrdersTable;

import React from 'react';

export const VendorsTable = ({ vendors }) => {
  if (vendors.length === 0) {
    return <p>No vendors found.</p>;
  }

  return (
    <table className="table" id="vendors">
      <thead>
        <tr>
          <th>Name</th>
          <th>Products</th>
          <th>Rating</th>
        </tr>
      </thead>
      <tbody>
        {vendors.map((vendor) => (
          <tr key={vendor.id}>
            <td>{vendor.name}</td>
            <td>{vendor.products}</td>
            <td>{vendor.rating}★</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default VendorsTable;

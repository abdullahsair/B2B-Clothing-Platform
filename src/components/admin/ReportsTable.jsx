import React from 'react';

export const ReportsTable = ({ onExportCSV }) => {
  return (
    <table className="table" id="report">
      <thead>
        <tr>
          <th>Metric</th>
          <th>Value</th>
          <th>Export</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Top categories</td>
          <td>Men, Women, Accessories</td>
          <td>
            <button 
              className="btn btn-secondary" 
              id="exp"
              onClick={onExportCSV}
            >
              Export CSV
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  );
};

export default ReportsTable;

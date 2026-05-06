import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

function DailyReport() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchReport = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/orders/daily-report', { params: { date: selectedDate } });
      setReportData(response.data);
      if (response.data.orders.length === 0) {
        const latest = response.data.latestAvailableDate;
        if (latest) {
          toast(`No orders for ${selectedDate}. Latest orders are on ${latest}.`, { icon: 'ℹ️' });
          setSelectedDate(latest);
        } else {
          toast('No orders found (orders table is empty).', { icon: 'ℹ️' });
        }
      }
    } catch (error) {
      toast.error('Failed to fetch report');
      setReportData(null);
    } finally {
      setLoading(false);
    }
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Daily Orders Report</h2>
          
          <div className="mb-8 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3 py-2 border rounded-lg"
              />
              <div className="space-x-2">
                <button
                  onClick={fetchReport}
                  disabled={loading}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50"
                >
                  {loading ? 'Loading...' : 'Generate Report'}
                </button>
                {reportData && reportData.orders.length > 0 && (
                  <button
                    onClick={printReport}
                    className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
                  >
                    Print Report
                  </button>
                )}
              </div>
            </div>
          </div>

          {reportData && reportData.orders.length > 0 && (
            <div className="print-content">
              <div className="text-center mb-8">
                <h3 className="text-xl font-bold">Beauty Warehouse</h3>
                <h4 className="text-lg">Daily Orders Report</h4>
                <p className="text-gray-600">Date: {new Date(reportData.date).toLocaleDateString()}</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-2 text-left">Order #</th>
                      <th className="px-4 py-2 text-left">Customer Name</th>
                      <th className="px-4 py-2 text-left">Location</th>
                      <th className="px-4 py-2 text-left">Telephone</th>
                      <th className="px-4 py-2 text-left">Product</th>
                      <th className="px-4 py-2 text-left">Quantity</th>
                      <th className="px-4 py-2 text-left">Unit Price</th>
                      <th className="px-4 py-2 text-left">Total Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData.orders.map((order, index) => (
                      <tr key={index} className="border-b">
                        <td className="px-4 py-2">{order.order_number}</td>
                        <td className="px-4 py-2">{order.customer_name}</td>
                        <td className="px-4 py-2">{order.location}</td>
                        <td className="px-4 py-2">{order.telephone}</td>
                        <td className="px-4 py-2">{order.productName}</td>
                        <td className="px-4 py-2">{order.product_quantity}</td>
                        <td className="px-4 py-2">${order.unit_price}</td>
                        <td className="px-4 py-2">${order.total_price}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-50 font-bold">
                    <tr>
                      <td colSpan="7" className="px-4 py-2 text-right">Total Orders:</td>
                      <td className="px-4 py-2">
                        {new Set(reportData.orders.map(o => o.order_number)).size}
                      </td>
                    </tr>
                    <tr>
                      <td colSpan="7" className="px-4 py-2 text-right">Total Revenue:</td>
                      <td className="px-4 py-2">
                        ${reportData.orders.reduce((sum, order) => sum + parseFloat(order.total_price), 0).toFixed(2)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media print {
          .print-content {
            margin: 0;
            padding: 20px;
          }
          button {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

export default DailyReport;
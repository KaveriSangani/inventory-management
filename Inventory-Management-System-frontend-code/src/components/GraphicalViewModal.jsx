// components/GraphicalViewModal.jsx
import React, { useEffect, useState } from 'react';
import Modal from './Modal'; // Ensure you have a Modal component
import { Bar } from 'react-chartjs-2'; // Import Bar chart component
import { Chart, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js'; // Import necessary components
import axios from '../axios'; // Ensure axios is set up to include base URL

// Register the components
Chart.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const GraphicalViewModal = ({ isOpen, onClose }) => {
  const [products, setProducts] = useState([]);
  const [chartData, setChartData] = useState({});

  // Fetch Products
  const fetchProducts = async () => {
    try {
      const token = localStorage.getItem('token'); // Get the token from local storage
      const response = await axios.get('http://localhost:8092/api/products', {
        headers: {
          'Authorization': `Bearer ${token}` // Include the token in the header
        }
      });
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchProducts();
    }
  }, [isOpen]);

  useEffect(() => {
    if (products.length > 0) {
      const labels = products.map(product => product.pname);
      const data = products.map(product => product.quantity);
      setChartData({
        labels: labels,
        datasets: [
          {
            label: 'Product Quantity',
            data: data,
            backgroundColor: 'rgba(75, 192, 192, 0.6)', // Single color for all bars
          },
        ],
      });
    }
  }, [products]);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <h2>Graphical View of Products Quantity</h2>
      {chartData.labels ? (
        <Bar data={chartData} options={{
          scales: {
            x: {
              title: {
                display: true,
                text: 'Product Name',
              },
            },
            y: {
              title: {
                display: true,
                text: 'Quantity',
              },
              beginAtZero: true,
            },
          },
        }} />
      ) : (
        <p>Loading chart...</p>
      )}
      <button onClick={onClose}>Close</button>
    </Modal>
  );
};

export default GraphicalViewModal;
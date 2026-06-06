import React, { useContext, useEffect, useState } from 'react'
import './MyOrders.css'
import { StoreContext } from './../../components/context/StoreContext';
import axios from 'axios';
import { assets } from './../../assets/assets';

const MyOrders = () => {

  const { url, token } = useContext(StoreContext);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(
        url + '/api/order/userorders',
        {},
        { headers: { token }, timeout: 10000 }
      );
      if (response.data.success) {
        setData(response.data.data || []);
      } else {
        setError(response.data.message || 'Failed to load orders');
      }
    } catch (err) {
      setError('Could not connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (token) {
      fetchOrders();
    } else {
      setLoading(false);
    }
  }, [token])

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>

      {loading && (
        <div className="my-orders-state">
          <div className="my-orders-spinner" />
          <p>Loading your orders...</p>
        </div>
      )}

      {!loading && !token && (
        <div className="my-orders-state">
          <p>Please sign in to view your orders.</p>
        </div>
      )}

      {!loading && token && error && (
        <div className="my-orders-state">
          <p className="my-orders-error">{error}</p>
          <button className="retry-btn" onClick={fetchOrders}>Retry</button>
        </div>
      )}

      {!loading && token && !error && data.length === 0 && (
        <div className="my-orders-state">
          <img src={assets.parcel_icon} alt="no orders" style={{ width: 60, opacity: 0.4 }} />
          <p>No orders yet. Start ordering!</p>
        </div>
      )}

      {!loading && token && !error && data.length > 0 && (
        <div className="container">
          {data.map((order, index) => (
            <div key={index} className="my-orders-order">

              <img src={assets.parcel_icon} alt="order" />

              <div className="order-items">
                {order.items.map((item, i) => (
                  <span key={i}>
                    <strong>{item.name}</strong> × {item.quantity}
                    {i < order.items.length - 1 ? ', ' : ''}
                  </span>
                ))}
              </div>

              <p className="order-amount">₹{order.amount}.00</p>

              <p className="order-count">Items: {order.items.length}</p>

              <p className="order-status">
                <span className="status-dot" />
                {order.status}
              </p>

              <button onClick={fetchOrders}>Track Order</button>

            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MyOrders

import React, { useEffect, useState } from 'react'
import './OrderConfirmation.css'
import { useLocation, useNavigate } from 'react-router-dom'

const OrderConfirmation = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const [progress, setProgress] = useState(0)

  const { orderId, total, items = [], address, paymentMethod } = location.state || {}

  // Redirect if accessed directly without state
  useEffect(() => {
    if (!orderId) navigate('/')
  }, [orderId])

  // Animate progress bar
  useEffect(() => {
    const timer = setTimeout(() => setProgress(30), 500)
    return () => clearTimeout(timer)
  }, [])

  const estimatedTime = '30 - 45 minutes'
  const steps = [
    { label: 'Order Placed', icon: '✅', done: true },
    { label: 'Preparing', icon: '👨‍🍳', done: false },
    { label: 'Out for Delivery', icon: '🛵', done: false },
    { label: 'Delivered', icon: '🏠', done: false },
  ]

  if (!orderId) return null

  return (
    <div className="confirm">

      {/* Success Banner */}
      <div className="confirm__banner">
        <div className="confirm__checkmark">
          <span>✓</span>
        </div>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for your order. We're preparing your food right now.</p>
      </div>

      <div className="confirm__body">

        {/* LEFT */}
        <div className="confirm__left">

          {/* Order ID Card */}
          <div className="confirm__card">
            <div className="confirm__order-id">
              <div>
                <p className="confirm__label">Order ID</p>
                <p className="confirm__id">#{orderId}</p>
              </div>
              <div>
                <p className="confirm__label">Estimated Time</p>
                <p className="confirm__eta">⏱ {estimatedTime}</p>
              </div>
              <div>
                <p className="confirm__label">Payment</p>
                <p className="confirm__payment-badge">
                  {paymentMethod === 'cod' ? '💵 Cash on Delivery' : '💳 Online Payment'}
                </p>
              </div>
            </div>
          </div>

          {/* Tracking Steps */}
          <div className="confirm__card">
            <h2 className="confirm__section-title">📦 Order Tracking</h2>
            <div className="confirm__track">
              {steps.map((step, i) => (
                <div key={i} className="confirm__track-step">
                  <div className={`confirm__track-dot ${i === 0 ? 'confirm__track-dot--active' : ''}`}>
                    {step.icon}
                  </div>
                  <div className="confirm__track-info">
                    <p className={`confirm__track-label ${i === 0 ? 'confirm__track-label--active' : ''}`}>
                      {step.label}
                    </p>
                    {i === 0 && <p className="confirm__track-sub">Just now</p>}
                    {i === 1 && <p className="confirm__track-sub">~10-15 mins</p>}
                    {i === 2 && <p className="confirm__track-sub">~20-30 mins</p>}
                    {i === 3 && <p className="confirm__track-sub">~30-45 mins</p>}
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`confirm__track-line ${i === 0 ? 'confirm__track-line--done' : ''}`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Delivery Address */}
          {address && (
            <div className="confirm__card">
              <h2 className="confirm__section-title">📍 Delivery Address</h2>
              <div className="confirm__address">
                <p className="confirm__address-name">{address.firstName} {address.lastName}</p>
                <p>{address.street}</p>
                <p>{address.city}, {address.state} - {address.zipcode}</p>
                <p>{address.country}</p>
                <p className="confirm__address-phone">📞 {address.phone}</p>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT — Order Summary */}
        <div className="confirm__right">
          <div className="confirm__card confirm__summary">
            <h2 className="confirm__section-title">🛍️ Order Summary</h2>
            <div className="confirm__items">
              {items.map(item => (
                <div key={item._id} className="confirm__item">
                  <img src={item.image} alt={item.name} />
                  <div className="confirm__item-info">
                    <p className="confirm__item-name">{item.name}</p>
                    <p className="confirm__item-qty">× {item.quantity}</p>
                  </div>
                  <p className="confirm__item-price">₹{item.price * item.quantity}</p>
                </div>
              ))}
            </div>

            <div className="confirm__divider" />

            <div className="confirm__total-box">
              <span>Total Paid</span>
              <span className="confirm__total-amount">₹{total}</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="confirm__actions">
            <button className="confirm__btn confirm__btn--primary" onClick={() => navigate('/myorders')}>
              📋 Track Order
            </button>
            <button className="confirm__btn confirm__btn--secondary" onClick={() => navigate('/')}>
              🏠 Back to Home
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default OrderConfirmation

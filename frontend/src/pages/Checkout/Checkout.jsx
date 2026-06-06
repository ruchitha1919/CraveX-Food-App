import React, { useContext, useEffect, useState } from 'react'
import './Checkout.css'
import { StoreContext } from '../../components/context/StoreContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Checkout = () => {
  const { getTotalCartAmount, token, food_list, cartItems, url, setCartItems } = useContext(StoreContext)
  const navigate = useNavigate()

  const [address, setAddress] = useState({
    firstName: '', lastName: '', email: '',
    street: '', city: '', state: '',
    zipcode: '', country: 'India', phone: ''
  })
  const [paymentMethod, setPaymentMethod] = useState('cod')
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (getTotalCartAmount() === 0) navigate('/cart')
  }, [])

  const handleChange = (e) => {
    setAddress(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }))
  }

  const validate = () => {
    const required = ['firstName', 'lastName', 'email', 'street', 'city', 'state', 'zipcode', 'phone']
    const newErrors = {}
    required.forEach(field => {
      if (!address[field].trim()) newErrors[field] = 'Required'
    })
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const cartItemsList = food_list.filter(item => cartItems[item._id] > 0)
  const subtotal = getTotalCartAmount()
  const deliveryFee = subtotal === 0 ? 0 : 50
  const total = subtotal + deliveryFee

  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    if (!validate()) return

    const orderItems = cartItemsList.map(item => ({
      ...item,
      quantity: cartItems[item._id]
    }))

    const orderData = {
      address,
      items: orderItems,
      amount: total,
      paymentMethod
    }

    try {
      setLoading(true)

      if (paymentMethod === 'stripe' && token) {
        const response = await axios.post(url + '/api/order/place', orderData, { headers: { token } })
        if (response.data.success) {
          window.location.replace(response.data.session_url)
        } else {
          alert('Payment failed. Please try again.')
        }
      } else {
        // COD or guest — generate local order ID and go to confirmation
        let orderId = 'CRX' + Date.now().toString().slice(-8)
        if (token) {
          try {
            const response = await axios.post(url + '/api/order/place', orderData, { headers: { token } })
            if (response.data.success) {
              orderId = response.data.orderId || orderId
            }
          } catch (err) {
            // continue with local orderId even if API fails
          }
        }
        setCartItems({})
        navigate('/order-confirmation', {
          state: { orderId, total, items: orderItems, address, paymentMethod }
        })
      }
    } catch (err) {
      alert('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = (field) => `checkout__input${errors[field] ? ' checkout__input--error' : ''}`

  return (
    <div className="checkout">
      {/* Progress Bar */}
      <div className="checkout__progress">
        <div className="checkout__step checkout__step--done">
          <div className="checkout__step-dot">✓</div>
          <span>Cart</span>
        </div>
        <div className="checkout__step-line checkout__step-line--done" />
        <div className="checkout__step checkout__step--active">
          <div className="checkout__step-dot">2</div>
          <span>Checkout</span>
        </div>
        <div className="checkout__step-line" />
        <div className="checkout__step">
          <div className="checkout__step-dot">3</div>
          <span>Confirmation</span>
        </div>
      </div>

      <form className="checkout__body" onSubmit={handlePlaceOrder}>

        {/* LEFT COLUMN */}
        <div className="checkout__left">

          {/* DELIVERY ADDRESS */}
          <div className="checkout__card">
            <div className="checkout__card-header">
              <span className="checkout__card-icon">📍</span>
              <h2>Delivery Address</h2>
            </div>
            <div className="checkout__grid-2">
              <div className="checkout__field">
                <label>First Name</label>
                <input className={inputClass('firstName')} name="firstName" value={address.firstName} onChange={handleChange} placeholder="John" />
                {errors.firstName && <span className="checkout__error">{errors.firstName}</span>}
              </div>
              <div className="checkout__field">
                <label>Last Name</label>
                <input className={inputClass('lastName')} name="lastName" value={address.lastName} onChange={handleChange} placeholder="Doe" />
                {errors.lastName && <span className="checkout__error">{errors.lastName}</span>}
              </div>
            </div>
            <div className="checkout__field">
              <label>Email Address</label>
              <input className={inputClass('email')} name="email" type="email" value={address.email} onChange={handleChange} placeholder="john@example.com" />
              {errors.email && <span className="checkout__error">{errors.email}</span>}
            </div>
            <div className="checkout__field">
              <label>Phone Number</label>
              <input className={inputClass('phone')} name="phone" value={address.phone} onChange={handleChange} placeholder="+91 98765 43210" />
              {errors.phone && <span className="checkout__error">{errors.phone}</span>}
            </div>
            <div className="checkout__field">
              <label>Street Address</label>
              <input className={inputClass('street')} name="street" value={address.street} onChange={handleChange} placeholder="123 Main Street" />
              {errors.street && <span className="checkout__error">{errors.street}</span>}
            </div>
            <div className="checkout__grid-2">
              <div className="checkout__field">
                <label>City</label>
                <input className={inputClass('city')} name="city" value={address.city} onChange={handleChange} placeholder="Mumbai" />
                {errors.city && <span className="checkout__error">{errors.city}</span>}
              </div>
              <div className="checkout__field">
                <label>State</label>
                <input className={inputClass('state')} name="state" value={address.state} onChange={handleChange} placeholder="Maharashtra" />
                {errors.state && <span className="checkout__error">{errors.state}</span>}
              </div>
            </div>
            <div className="checkout__grid-2">
              <div className="checkout__field">
                <label>ZIP Code</label>
                <input className={inputClass('zipcode')} name="zipcode" value={address.zipcode} onChange={handleChange} placeholder="400001" />
                {errors.zipcode && <span className="checkout__error">{errors.zipcode}</span>}
              </div>
              <div className="checkout__field">
                <label>Country</label>
                <input className="checkout__input" name="country" value={address.country} onChange={handleChange} placeholder="India" />
              </div>
            </div>
          </div>

          {/* PAYMENT METHOD */}
          <div className="checkout__card">
            <div className="checkout__card-header">
              <span className="checkout__card-icon">💳</span>
              <h2>Payment Method</h2>
            </div>
            <div className="checkout__payment-options">
              <label className={`checkout__payment-option${paymentMethod === 'cod' ? ' checkout__payment-option--active' : ''}`}>
                <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                <div className="checkout__payment-icon">🚚</div>
                <div>
                  <p className="checkout__payment-title">Cash on Delivery</p>
                  <p className="checkout__payment-desc">Pay when your order arrives</p>
                </div>
              </label>
              <label className={`checkout__payment-option${paymentMethod === 'stripe' ? ' checkout__payment-option--active' : ''}`}>
                <input type="radio" name="payment" value="stripe" checked={paymentMethod === 'stripe'} onChange={() => setPaymentMethod('stripe')} />
                <div className="checkout__payment-icon">💳</div>
                <div>
                  <p className="checkout__payment-title">Pay Online (Stripe)</p>
                  <p className="checkout__payment-desc">Credit / Debit card, UPI</p>
                </div>
              </label>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN — ORDER SUMMARY */}
        <div className="checkout__right">
          <div className="checkout__card checkout__summary">
            <div className="checkout__card-header">
              <span className="checkout__card-icon">🛍️</span>
              <h2>Order Summary</h2>
            </div>

            <div className="checkout__items">
              {cartItemsList.map(item => (
                <div key={item._id} className="checkout__item">
                  <img src={item.image} alt={item.name} />
                  <div className="checkout__item-info">
                    <p className="checkout__item-name">{item.name}</p>
                    <p className="checkout__item-qty">Qty: {cartItems[item._id]}</p>
                  </div>
                  <p className="checkout__item-price">₹{item.price * cartItems[item._id]}</p>
                </div>
              ))}
            </div>

            <div className="checkout__divider" />

            <div className="checkout__totals">
              <div className="checkout__total-row">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="checkout__total-row">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee}</span>
              </div>
              <div className="checkout__total-row checkout__total-row--total">
                <span>Total</span>
                <span>₹{total}</span>
              </div>
            </div>

            <button type="submit" className="checkout__place-btn" disabled={loading}>
              {loading ? (
                <span className="checkout__spinner" />
              ) : (
                <>
                  {paymentMethod === 'stripe' ? '💳 Pay Now' : '🚀 Place Order'}
                </>
              )}
            </button>

            <p className="checkout__secure">🔒 Secure & Encrypted Checkout</p>
          </div>
        </div>

      </form>
    </div>
  )
}

export default Checkout

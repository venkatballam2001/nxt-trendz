import {useState} from 'react'
import Popup from 'reactjs-popup'

import './index.css'

const PaymentPopup = ({cartList, total, trigger}) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('')

  const [orderPlaced, setOrderPlaced] = useState(false)

  const onSelectPaymentMethod = event => {
    setSelectedPaymentMethod(event.target.value)
  }

  const onConfirmOrder = () => {
    setOrderPlaced(true)
  }

  return (
    <Popup modal trigger={trigger}>
      {close => (
        <div className="payment-popup-container">
          {!orderPlaced ? (
            <>
              <h1 className="payment-popup-heading">Payment</h1>

              <div className="payment-methods-container">
                <h2 className="payment-methods-heading">Payment Method</h2>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Card"
                    disabled
                  />
                  Card
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Net Banking"
                    disabled
                  />
                  Net Banking
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="UPI"
                    disabled
                  />
                  UPI
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Wallet"
                    disabled
                  />
                  Wallet
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={selectedPaymentMethod === 'Cash on Delivery'}
                    onChange={onSelectPaymentMethod}
                  />
                  Cash on Delivery
                </label>
              </div>

              <div className="order-summary-container">
                <h2 className="order-summary-heading">Order Summary</h2>

                <p>Items: {cartList.length}</p>

                <p>Total: Rs {total}/-</p>
              </div>

              <div className="popup-buttons-container">
                <button
                  type="button"
                  className="confirm-order-button"
                  disabled={selectedPaymentMethod !== 'Cash on Delivery'}
                  onClick={onConfirmOrder}
                >
                  Confirm Order
                </button>

                <button
                  type="button"
                  className="close-button"
                  onClick={() => close()}
                >
                  Close
                </button>
              </div>
            </>
          ) : (
            <div className="success-message-container">
              <h1>Your order has been placed successfully</h1>

              <button
                type="button"
                className="close-button"
                onClick={() => close()}
              >
                Close
              </button>
            </div>
          )}
        </div>
      )}
    </Popup>
  )
}

export default PaymentPopup

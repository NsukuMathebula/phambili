import React, { useState } from 'react';
import { X, CreditCard, Banknote } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CheckoutModal({ isOpen, onClose }: CheckoutModalProps) {
  const { cartItems, getTotalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'eft'>('card');
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
  });

  if (!isOpen) return null;

  const total = getTotalPrice();
  const deliveryFee = total > 200 ? 0 : 25;
  const grandTotal = total + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // This would integrate with your actual payment processor
    alert(`Order placed successfully! 
    
Payment Method: ${paymentMethod === 'card' ? 'Card Payment' : 'EFT Payment'}
Total: R${grandTotal.toFixed(2)}

${paymentMethod === 'eft' ? 
  `Please make an EFT payment to:
Account: Phambili Ngombono
Bank: Standard Bank
Account No: 123456789
Branch Code: 051001
Reference: ${customerInfo.name}-${Date.now()}` : 
  'Card payment processing...'}`);
    
    clearCart();
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {/* Customer Information */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4">Delivery Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
              />
              <input
                type="email"
                placeholder="Email"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({...customerInfo, phone: e.target.value})}
              />
              <input
                type="text"
                placeholder="City"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
                value={customerInfo.city}
                onChange={(e) => setCustomerInfo({...customerInfo, city: e.target.value})}
              />
            </div>
            <input
              type="text"
              placeholder="Full Address"
              required
              className="w-full mt-4 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              value={customerInfo.address}
              onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
            />
            <input
              type="text"
              placeholder="Postal Code"
              required
              className="w-full mt-4 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              value={customerInfo.postalCode}
              onChange={(e) => setCustomerInfo({...customerInfo, postalCode: e.target.value})}
            />
          </div>

          {/* Payment Method */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
            <div className="space-y-3">
              <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={paymentMethod === 'card'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'card')}
                  className="mr-3"
                />
                <CreditCard className="h-5 w-5 mr-3 text-blue-600" />
                <div>
                  <div className="font-medium">Card Payment</div>
                  <div className="text-sm text-gray-600">Pay securely with your card</div>
                </div>
              </label>
              
              <label className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="eft"
                  checked={paymentMethod === 'eft'}
                  onChange={(e) => setPaymentMethod(e.target.value as 'eft')}
                  className="mr-3"
                />
                <Banknote className="h-5 w-5 mr-3 text-green-600" />
                <div>
                  <div className="font-medium">EFT Payment</div>
                  <div className="text-sm text-gray-600">Direct bank transfer</div>
                </div>
              </label>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold mb-3">Order Summary</h3>
            {cartItems.map(item => (
              <div key={item.id} className="flex justify-between text-sm mb-1">
                <span>{item.name} x{item.quantity}</span>
                <span>R{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between text-sm mb-1">
                <span>Subtotal:</span>
                <span>R{total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm mb-1">
                <span>Delivery:</span>
                <span>{deliveryFee === 0 ? 'Free' : `R${deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total:</span>
                <span>R{grandTotal.toFixed(2)}</span>
              </div>
            </div>
            {deliveryFee === 0 && (
              <p className="text-green-600 text-sm mt-2">🎉 Free delivery on orders over R200!</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
          >
            {paymentMethod === 'card' ? 'Pay Now' : 'Place Order (EFT)'}
          </button>
        </form>
      </div>
    </div>
  );
}
'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { CreditCard, Landmark, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const SHIPPING_OPTIONS = [
  { id: 'express', name: 'Express 24 hours', price: 123 },
  { id: 'normal', name: 'Normal Shipping', price: 47 },
  { id: 'international', name: 'International', price: 80 },
];

function CheckoutForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [productName, setProductName] = useState('Standard Item');
  const [productPrice, setProductPrice] = useState(0);
  
  const [shippingMethod, setShippingMethod] = useState(SHIPPING_OPTIONS[1]);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  // Use effects to read product from URL
  useEffect(() => {
    const title = searchParams.get('title');
    const price = searchParams.get('price');
    if (title) setProductName(title);
    if (price) setProductPrice(Number(price));
  }, [searchParams]);

  const total = productPrice + shippingMethod.price;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          productName,
          productPrice,
          shippingMethod: shippingMethod.name,
          shippingCost: shippingMethod.price,
          total,
          paymentMethod,
        }),
      });

      if (!response.ok) {
        throw new Error('Checkout failed');
      }

      setIsSuccess(true);
    } catch (err) {
      setError('An error occurred during checkout. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="max-w-2xl mx-auto mt-24 bg-white/5 border border-white/10 p-12 rounded-2xl backdrop-blur-md text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 mb-6">
          <CheckCircle className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-heading font-extrabold text-white mb-4 tracking-tight">Order Confirmed!</h1>
        <p className="text-gray-400 mb-8 leading-relaxed">
          Thank you for your order. We have received your request and will process it shortly. 
          Notifications have been sent to you and our administration team.
        </p>
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-widest rounded-lg px-8 py-4 transition-all duration-200"
        >
          Return to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-4 tracking-tight">Checkout</h1>
        <p className="text-gray-400">Complete your details below to finalize your order.</p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Details */}
        <div className="lg:col-span-7 space-y-10">
          
          {/* Customer Details */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md">
            <h2 className="text-xl font-bold text-white mb-6 tracking-tight">Customer Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">First Name</label>
                <input required name="firstName" type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors" placeholder="John" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Last Name</label>
                <input required name="lastName" type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors" placeholder="Doe" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Address</label>
                <input required name="email" type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors" placeholder="john@example.com" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Phone Number</label>
                <input required name="phone" type="tel" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors" placeholder="+44 7700 900000" />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md">
            <h2 className="text-xl font-bold text-white mb-6 tracking-tight">Shipping Address</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Street Address</label>
                <input required name="address" type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors" placeholder="123 Example Street" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">City</label>
                <input required name="city" type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors" placeholder="London" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Postal Code</label>
                <input required name="postalCode" type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none transition-colors" placeholder="SW1A 1AA" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Country</label>
                <select required name="country" className="w-full bg-[#121212] border border-white/10 rounded-lg px-4 py-3 text-white focus:border-blue-500 focus:outline-none transition-colors appearance-none">
                  <option value="UK">United Kingdom</option>
                  <option value="US">United States</option>
                  <option value="EU">European Union</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md">
            <h2 className="text-xl font-bold text-white mb-6 tracking-tight">Payment Method</h2>
            
            <div className="space-y-4">
              {/* Bank Transfer Option */}
              <label className={`block p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'bank_transfer' ? 'bg-blue-500/10 border-blue-500/50' : 'bg-white/5 border-white/10 hover:border-white/30'}`}>
                <div className="flex items-center gap-4">
                  <input 
                    type="radio" 
                    name="paymentMethodSelector"
                    value="bank_transfer"
                    checked={paymentMethod === 'bank_transfer'}
                    onChange={() => setPaymentMethod('bank_transfer')}
                    className="w-4 h-4 text-blue-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white flex items-center gap-2"><Landmark className="w-4 h-4" /> Bank Transfer</span>
                    </div>
                  </div>
                </div>
                {paymentMethod === 'bank_transfer' && (
                  <div className="mt-4 pl-8 text-sm text-gray-400">
                    <p>Make your payment directly into our bank account. Please use your Order ID as the payment reference. Your order will not be shipped until the funds have cleared.</p>
                  </div>
                )}
              </label>

              {/* Credit Card Option */}
              <label className={`block p-4 border rounded-xl cursor-pointer transition-colors ${paymentMethod === 'credit_card' ? 'bg-blue-500/10 border-blue-500/50' : 'bg-white/5 border-white/10 hover:border-white/30'}`}>
                <div className="flex items-center gap-4">
                  <input 
                    type="radio" 
                    name="paymentMethodSelector"
                    value="credit_card"
                    checked={paymentMethod === 'credit_card'}
                    onChange={() => setPaymentMethod('credit_card')}
                    className="w-4 h-4 text-blue-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white flex items-center gap-2"><CreditCard className="w-4 h-4" /> Credit Card</span>
                    </div>
                  </div>
                </div>
                {paymentMethod === 'credit_card' && (
                  <div className="mt-4 pl-8 text-sm text-gray-400">
                    <p>A secure payment link will be emailed to you shortly after placing your order. Your order will be processed once payment is completed.</p>
                  </div>
                )}
              </label>
            </div>
            
            {error && (
              <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-400">{error}</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Order Summary */}
        <div className="lg:col-span-5">
          <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-md sticky top-24">
            <h2 className="text-xl font-bold text-white mb-6 tracking-tight">Order Summary</h2>
            
            {/* Items */}
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <div>
                  <h4 className="font-semibold text-white">{productName}</h4>
                  <p className="text-sm text-gray-400">Qty: 1</p>
                </div>
                <span className="font-bold text-white">£{productPrice.toLocaleString()}</span>
              </div>
            </div>

            {/* Shipping Options */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Shipping Method</h3>
              <div className="space-y-3">
                {SHIPPING_OPTIONS.map((option) => (
                  <label key={option.id} className={`flex items-center justify-between p-3 border rounded-xl cursor-pointer transition-colors ${shippingMethod.id === option.id ? 'bg-blue-500/10 border-blue-500/50' : 'bg-white/5 border-white/10 hover:border-white/30'}`}>
                    <div className="flex items-center gap-3">
                      <input 
                        type="radio" 
                        name="shippingSelector"
                        value={option.id}
                        checked={shippingMethod.id === option.id}
                        onChange={() => setShippingMethod(option)}
                        className="w-4 h-4 text-blue-500"
                      />
                      <span className="text-sm font-medium text-white">{option.name}</span>
                    </div>
                    <span className="text-sm font-bold text-white">£{option.price}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="space-y-3 pb-6 border-b border-white/5">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>£{productPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span>£{shippingMethod.price}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center py-6">
              <span className="text-lg font-bold text-white">Total</span>
              <span className="text-3xl font-heading font-extrabold text-blue-400">£{total.toLocaleString()}</span>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm uppercase tracking-widest rounded-lg py-4 transition-all duration-200 shadow-lg shadow-blue-600/10 disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
            >
              {isSubmitting ? 'Processing...' : 'Place Order'}
              {!isSubmitting && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <div className="bg-[#050505] min-h-screen py-24 relative overflow-hidden">
      {/* Ambient Gradient */}
      <div className="absolute inset-x-0 top-0 h-[400px] bg-gradient-to-b from-blue-950/15 via-transparent to-transparent pointer-events-none z-0" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Suspense fallback={<div className="text-center text-white p-12">Loading checkout...</div>}>
          <CheckoutForm />
        </Suspense>
      </div>
    </div>
  );
}

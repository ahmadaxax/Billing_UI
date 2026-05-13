import React, { useState } from 'react';
import { RefreshCw, Wallet, Tag, ChevronUp, Circle, CheckCircle2 } from 'lucide-react';
import './OrderSummary.css';

const COUPONS = [
  { code: 'WELCOME20', label: '20% off on your first month' },
  { code: 'ANNUAL50', label: '50% off on annual plans' },
];

const PLAN_PRICE = 4999;
const TAX_RATE = 0.18;
const WALLET_BALANCE = 500;
const MONTHS = 3; // subtotal is 14,999 (3 months)

const OrderSummary = () => {
  const [couponOpen, setCouponOpen] = useState(true);
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20');
  const [couponInput, setCouponInput] = useState('');
  const [walletApplied, setWalletApplied] = useState(false);

  const subtotal = PLAN_PRICE * MONTHS;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + tax - (walletApplied ? WALLET_BALANCE : 0);

  const fmtINR = (n) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }).format(n);

  return (
    <aside className="order-summary">
      <h2 className="order-summary__title">Order Summary</h2>

      {/* Plan Card */}
      <div className="plan-card">
        <div className="plan-card__price">
          <span className="plan-card__amount">₹{PLAN_PRICE.toLocaleString('en-IN')}</span>
          <span className="plan-card__period">/month</span>
        </div>
        <div className="plan-card__meta">
          <span className="plan-card__tag">SELECTED PLAN</span>
          <span className="plan-card__name">Startup</span>
        </div>
        <p className="plan-card__credits">Includes 5,000 credits/mo.</p>
      </div>

      {/* Upgrade Banner */}
      <button className="upgrade-banner">
        <RefreshCw size={14} className="upgrade-banner__icon" />
        Upgrade to Growth Plan
      </button>

      {/* Wallet */}
      <div className="wallet-row">
        <div className="wallet-row__left">
          <Wallet size={16} className="wallet-row__icon" />
          <div>
            <p className="wallet-row__label">Wallet Balance</p>
            <p className="wallet-row__balance">₹{WALLET_BALANCE.toFixed(2)} available</p>
          </div>
        </div>
        <button
          className={`wallet-row__apply${walletApplied ? ' applied' : ''}`}
          onClick={() => setWalletApplied(p => !p)}
        >
          {walletApplied ? 'Remove' : 'Apply'}
        </button>
      </div>

      {/* Coupon Section */}
      <div className="coupon-section">
        <button className="coupon-section__header" onClick={() => setCouponOpen(p => !p)}>
          <div className="coupon-section__header-left">
            <Tag size={15} className="coupon-section__tag-icon" />
            <span>Apply Coupon</span>
          </div>
          <ChevronUp
            size={16}
            className="coupon-section__chevron"
            style={{ transform: couponOpen ? 'rotate(0deg)' : 'rotate(180deg)', transition: 'transform 0.2s' }}
          />
        </button>

        {couponOpen && (
          <div className="coupon-section__body">
            <div className="coupon-input-row">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponInput}
                onChange={e => setCouponInput(e.target.value.toUpperCase())}
                className="coupon-input"
              />
              <button className="coupon-apply-btn">Apply</button>
            </div>

            <div className="coupon-list">
              {COUPONS.map(c => (
                <button
                  key={c.code}
                  className={`coupon-item${selectedCoupon === c.code ? ' coupon-item--selected' : ''}`}
                  onClick={() => setSelectedCoupon(prev => prev === c.code ? '' : c.code)}
                >
                  <div className="coupon-item__info">
                    <span className="coupon-item__code">{c.code}</span>
                    <span className="coupon-item__desc">{c.label}</span>
                  </div>
                  {selectedCoupon === c.code
                    ? <CheckCircle2 size={18} className="coupon-item__check selected" fill="#2563EB" color="white" />
                    : <Circle size={18} className="coupon-item__check" />
                  }
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="order-summary__divider" />

      {/* Totals */}
      <div className="totals">
        <div className="totals__row">
          <span className="totals__label">Subtotal</span>
          <span className="totals__value">{fmtINR(subtotal)}</span>
        </div>
        <div className="totals__row">
          <span className="totals__label">Tax (18% GST)</span>
          <span className="totals__value">{fmtINR(tax)}</span>
        </div>
        {walletApplied && (
          <div className="totals__row totals__row--discount">
            <span className="totals__label">Wallet Applied</span>
            <span className="totals__value">−{fmtINR(WALLET_BALANCE)}</span>
          </div>
        )}
        <div className="totals__row totals__row--total">
          <span className="totals__total-label">Total due today</span>
          <span className="totals__total-value">{total.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
        </div>
      </div>

      {/* CTA */}
      <button className="proceed-btn">Proceed to Payment</button>
    </aside>
  );
};

export default OrderSummary;

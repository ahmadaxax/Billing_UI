import React from 'react';
import Header from './components/Header';
import BillingForm from './components/BillingForm';
import OrderSummary from './components/OrderSummary';
import './App.css';

function App() {
  const handleCancel = () => alert('Cancel clicked – navigate to plans');
  const handleSave = (data) => {
    console.log('Saved billing details:', data);
    alert('Details saved successfully!');
  };

  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <div className="app__container">
          <button className="app__back-link" onClick={() => alert('Back to plans')}>
            ← Back to plans
          </button>
          <div className="app__content">
            <BillingForm onCancel={handleCancel} onSave={handleSave} />
            <OrderSummary />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

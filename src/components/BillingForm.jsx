import React, { useState } from 'react';
import './BillingForm.css';

const FormField = ({ label, placeholder, optional, type = 'text', value, onChange, name, readOnly }) => (
  <div className="form-field">
    <label className="form-field__label">
      {label}
      {optional && <span className="form-field__optional"> (Optional)</span>}
    </label>
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      className="form-field__input"
    />
  </div>
);

const SelectField = ({ label, placeholder, options, value, onChange, name }) => (
  <div className="form-field">
    <label className="form-field__label">{label}</label>
    <div className="form-field__select-wrap">
      <select name={name} value={value} onChange={onChange} className="form-field__select">
        <option value="">{placeholder}</option>
        {options.map(o => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <span className="form-field__chevron">&#8964;</span>
    </div>
  </div>
);

const INDIAN_STATES = [
  { value: 'DL', label: 'Delhi' },
  { value: 'MH', label: 'Maharashtra' },
  { value: 'KA', label: 'Karnataka' },
  { value: 'TN', label: 'Tamil Nadu' },
  { value: 'UP', label: 'Uttar Pradesh' },
  { value: 'GJ', label: 'Gujarat' },
  { value: 'RJ', label: 'Rajasthan' },
  { value: 'HR', label: 'Haryana' },
  { value: 'WB', label: 'West Bengal' },
  { value: 'TG', label: 'Telangana' },
];

const CITIES = {
  DL: [{ value: 'new-delhi', label: 'New Delhi' }],
  MH: [{ value: 'mumbai', label: 'Mumbai' }, { value: 'pune', label: 'Pune' }],
  KA: [{ value: 'bangalore', label: 'Bangalore' }],
  TN: [{ value: 'chennai', label: 'Chennai' }],
  UP: [{ value: 'lucknow', label: 'Lucknow' }, { value: 'noida', label: 'Noida' }],
  GJ: [{ value: 'ahmedabad', label: 'Ahmedabad' }],
  RJ: [{ value: 'jaipur', label: 'Jaipur' }],
  HR: [{ value: 'gurugram', label: 'Gurugram' }, { value: 'faridabad', label: 'Faridabad' }],
  WB: [{ value: 'kolkata', label: 'Kolkata' }],
  TG: [{ value: 'hyderabad', label: 'Hyderabad' }],
};

const BillingForm = ({ onCancel, onSave }) => {
  const [form, setForm] = useState({
    companyName: 'abhigyan',
    email: 'abhigyan.pandey@getreelax.com',
    gst: '',
    pan: '',
    premise: '',
    street: '',
    state: '',
    city: '',
    country: 'India',
    pinCode: '',
  });

  const handle = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'state' ? { city: '' } : {}),
    }));
  };

  const cities = form.state ? (CITIES[form.state] || []) : [];

  return (
    <div className="billing-form">
      <div className="billing-form__header">
        <h1 className="billing-form__title">Review your details</h1>
        <h2 className="billing-form__subtitle">Billing Information</h2>
      </div>

      <div className="billing-form__grid">
        <FormField
          label="Company Name"
          placeholder="abhigyan"
          name="companyName"
          value={form.companyName}
          onChange={handle}
        />
        <FormField
          label="Email"
          placeholder="abhigyan.pandey@getreelax.com"
          name="email"
          type="email"
          value={form.email}
          onChange={handle}
        />
        <FormField
          label="GST Number"
          optional
          placeholder="GST Number"
          name="gst"
          value={form.gst}
          onChange={handle}
        />
        <FormField
          label="PAN Number"
          optional
          placeholder="PAN Number"
          name="pan"
          value={form.pan}
          onChange={handle}
        />
        <FormField
          label="Premise/House no."
          placeholder="Premise/House no."
          name="premise"
          value={form.premise}
          onChange={handle}
        />
        <FormField
          label="Street"
          placeholder="Street"
          name="street"
          value={form.street}
          onChange={handle}
        />
        <SelectField
          label="State"
          placeholder="Select state"
          options={INDIAN_STATES}
          name="state"
          value={form.state}
          onChange={handle}
        />
        <SelectField
          label="City"
          placeholder="Select city"
          options={cities}
          name="city"
          value={form.city}
          onChange={handle}
        />
        <FormField
          label="Country"
          placeholder="India"
          name="country"
          value={form.country}
          readOnly
        />
        <FormField
          label="Pin Code"
          placeholder="Pincode"
          name="pinCode"
          value={form.pinCode}
          onChange={handle}
        />
      </div>

      <div className="billing-form__actions">
        <button className="billing-form__btn-cancel" onClick={onCancel}>Cancel</button>
        <button className="billing-form__btn-save" onClick={() => onSave(form)}>Save Details</button>
      </div>
    </div>
  );
};

export default BillingForm;

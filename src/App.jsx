import { useState } from 'react';

export default function App() {
  return (
    <div className='app'>
      <TipCalculator />
    </div>
  );
}

function TipCalculator() {
  // Single state object to drive all values
  const [state, setState] = useState({
    bill: '',
    percentage1: 0,
    percentage2: 0,
  });

  const { bill, percentage1, percentage2 } = state;

  // Tip calculation remains the same
  const tip = bill * ((percentage1 + percentage2) / 2 / 100);

  function handleReset() {
    setState({ bill: '', percentage1: 0, percentage2: 0 });
  }

  return (
    <div className='tip-calculator'>
      <BillInput
        bill={bill}
        onSetBill={(value) => setState((prev) => ({ ...prev, bill: value }))}
      />
      <SelectPercentage
        percentage={percentage1}
        onSelect={(value) => setState((prev) => ({ ...prev, percentage1: value }))}
      >
        How did you like the service?
      </SelectPercentage>
      <SelectPercentage
        percentage={percentage2}
        onSelect={(value) => setState((prev) => ({ ...prev, percentage2: value }))}
      >
        How did your friend like the service?
      </SelectPercentage>

      {bill > 0 && (
        <>
          <Output bill={bill} tip={tip} />
          <Reset onReset={handleReset} />
        </>
      )}
    </div>
  );
}

function BillInput({ bill, onSetBill }) {
  return (
    <div className='input-group'>
      <label className='label'>How much was the bill?</label>
      <input
        type='text'
        className='input'
        placeholder='Bill value'
        value={bill}
        onChange={(e) => onSetBill(Number(e.target.value))}
      />
    </div>
  );
}

function SelectPercentage({ children, percentage, onSelect }) {
  return (
    <div className='input-group'>
      <label className='label'>{children}</label>
      <select
        className='select'
        value={percentage}
        onChange={(e) => onSelect(Number(e.target.value))}
      >
        <option value='0'>Dissatisfied (0%)</option>
        <option value='5'>It was okay (5%)</option>
        <option value='10'>It was good (10%)</option>
        <option value='20'>Absolutely amazing! (20%)</option>
      </select>
    </div>
  );
}

function Output({ bill, tip }) {
  return (
    <h3 className='output'>
      You pay ${bill + tip} (${bill} + ${tip} tip)
    </h3>
  );
}

function Reset({ onReset }) {
  return (
    <button className='reset-btn' onClick={onReset}>
      Reset
    </button>
  );
}

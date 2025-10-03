import React, { useId } from 'react';
import './InputBox.css';

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountInputId = useId();

  return (
    <div className={`inputbox-container ${className}`}>
      <div className="inputbox-left">
        <label htmlFor={amountInputId} className="inputbox-label">
          {label}
        </label>
        <input
          id={amountInputId}
          className="inputbox-input"
          type="number"
          placeholder="Amount"
          disabled={amountDisable}
          value={amount}
          onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
        />
      </div>
      <div className="inputbox-right">
        <p className="inputbox-currency-label">Currency Type</p>
        <select
          className="inputbox-select"
          value={selectCurrency}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
          disabled={currencyDisable}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;

import React from 'react'
import { useId } from 'react';

//InputBox is the Function which takes two inputes label and class name. classnames default value is empty.
function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false, //optional
    currencyDisable = false, //optional 
    className = "",
}) {
    const amountInputId = useId()

    return (
        <div className={`bg-white p-3 rounded-lg text-sm flex ${className} `}> 
            <div className="w-1/2">
                <label htmlFor={amountInputId} 
                className="text-black/40 mb-2 inline-block">
                    {label}
                </label>
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-1.5"
                    type="number"
                    placeholder="Amount"
                    //we have to check that the input field is enabled or disable using below property.
                    disabled={amountDisable}
                    //this field must have some value
                    value={amount}
                    //if this amount is changed then for it we have to use our method onAmount change.
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="text-black/40 mb-2 w-full">Currency Type</p>
                <select
                    className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                    value={selectCurrency}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled = {currencyDisable}
                >
                    {currencyOptions.map((currency) => (
                        <option key={currency}
                        value={currency}>
                            {currency}
                        </option>
                    ))}
                      
                </select>
            </div>
        </div>
    );
}

export default InputBox;

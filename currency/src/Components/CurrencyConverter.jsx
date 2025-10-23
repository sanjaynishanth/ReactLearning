import { useEffect, useState } from 'react';
import img1 from '../assets/img.png'
import axios from "axios";

function CurrencyConverter() {

    const [amount, setAmount] = useState("100");
    const [fromCurrency, setFromCurrency] = useState("USD");
    const [toCurrency, setToCurrency] = useState("INR");
    const [convertedAmount, setconvertedAmount] = useState(null);
    const [exchangerate, setExchangerate] = useState(null);

    useEffect(() => {
        const getExchangeRate = async () => {
            try {
                let url = `https://api.exchangerate-api.com/v4/latest/${fromCurrency}`;
                const response = await axios.get(url);
                // console.log(response)
                setExchangerate(response.data.rates[toCurrency]);
            } catch (error) {
                console.log("An Error Occurred",error);
            }
        };
        getExchangeRate();
    }, [fromCurrency, toCurrency]);


    useEffect(() => {
        if (exchangerate != null) {
            setconvertedAmount((exchangerate * amount).toFixed(2));
        }
    }, [amount, exchangerate])

    const handleAmountChange = (e) => {
        const value = parseFloat(e.target.value);
        setAmount(isNaN(value) ? 0 : value);
    }
    const handleFromCurrency = (e) => {
        setFromCurrency(e.target.value);
    }

    const handleToCurrency = (e) => {
        setToCurrency(e.target.value);
    }



    return (
        <div className="flex justify-center items-center w-full h-screen bg-gradient-to-br from-green-50 to-blue-50">
            <div className=" p-2 w-[400px] h-[600px] bg-white rounded-lg">
                <div className='flex justify-center items-center '>
                    <img src={img1} alt="" className='w-60 h-50' />
                </div>
                <hr className=' border-b border-dashed  border-green-300 ' />
                <div className='flex justify-center p-2'>
                    <h1 className='text-2xl font-semibold text-gray-700' >
                        CURRENCY CONVERTER
                    </h1>
                </div>
                <hr className=' border-b border-dashed  border-green-300 ' />

                <div className='flex flex-col mt-4'>
                    <label htmlFor="amt" className='text-lg pb-1 text-slate-600 '>Amount:</label>
                    <input type="text" name="" id="amt" className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-200 text-slate-600" value={amount} onChange={handleAmountChange} />
                </div>

                <div className='flex flex-col mt-4'>
                    <label htmlFor="fromcurrency" className='text-lg pb-1 text-slate-600'>From Currency:</label>
                    <select name="" id="fromcurrency" className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-200 text-slate-600' value={fromCurrency} onChange={handleFromCurrency}>
                        <option value="USD">USD - United States Dollar</option>
                        <option value="EUR">EUR - Euro</option>
                        <option value="GBP">GBP - British Pound Sterling</option>
                        <option value="JPY">JPY - Japanese Yen</option>
                        <option value="AUD">AUD - Australian Dollar</option>
                        <option value="CAD">CAD - Canadian Dollar</option>
                        <option value="CNY">CNY - Chinese Yuan</option>
                        <option value="INR">INR - Indian Rupee</option>
                        <option value="BRL">BRL - Brazilian Real</option>
                        <option value="ZAR">ZAR - South African Rand</option>
                    </select>
                </div>
                <div className='flex flex-col mt-4'>
                    <label htmlFor="tocurrency" className='text-lg pb-1 text-slate-600'>To Currency:</label>
                    <select name="" id="tocurrency" className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-200 text-slate-600' value={toCurrency} onChange={handleToCurrency}>
                        <option value="USD">USD - United States Dollar</option>
                        <option value="EUR">EUR - Euro</option>
                        <option value="GBP">GBP - British Pound Sterling</option>
                        <option value="JPY">JPY - Japanese Yen</option>
                        <option value="AUD">AUD - Australian Dollar</option>
                        <option value="CAD">CAD - Canadian Dollar</option>
                        <option value="CNY">CNY - Chinese Yuan</option>
                        <option value="INR">INR - Indian Rupee</option>
                        <option value="BRL">BRL - Brazilian Real</option>
                        <option value="ZAR">ZAR - South African Rand</option>
                    </select>
                </div>

                <div className="flex justify-center items-center mt-5 w-[380px] h-10 border border-green-200 bg-green-50 text-green-800 p-2 rounded-lg">
                    <p className='text-center text-green-800'>{amount} {fromCurrency} is equal to {convertedAmount} {toCurrency}</p>
                </div>

            </div>
        </div>
    )
}

export default CurrencyConverter;
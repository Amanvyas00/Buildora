"use client";
import { useState } from "react";

export default function loanCalculator() {
  // States for Loan Calculator
  const [loanAmount, setLoanAmount] = useState(535002);
  const [tenure, setTenure] = useState(10);
  const [interestRate, setInterestRate] = useState(15);

  // EMI Calculation
  const monthlyInterest = interestRate / 12 / 100;
  const numberOfMonths = tenure * 12;
  const emi =
    (loanAmount *
      monthlyInterest *
      Math.pow(1 + monthlyInterest, numberOfMonths)) /
    (Math.pow(1 + monthlyInterest, numberOfMonths) - 1);

  const totalAmountPayable = emi * numberOfMonths;
  const interestAmount = totalAmountPayable - loanAmount;

  return (
    <section className="flex flex-col lg:flex-row justify-center items-stretch gap-8 p-8 bg-[#f1f5f9]">
      {/* Left Card - Home Construction Cost Calculator */}
      <div className="bg-[#012b63] text-white p-8 rounded-xl w-full max-w-md shadow-lg flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold text-center mb-6">
            Home Construction Cost Calculator
          </h2>

          {/* Select State */}
          <div className="mb-4">
            <label className="block mb-2 font-medium">Select State</label>
            <select className="w-full p-3 rounded-full bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500">
              <option>Select State</option>
              <option>Maharashtra</option>
              <option>Gujarat</option>
              <option>Madhya Pradesh</option>
            </select>
          </div>

          {/* Select City */}
          <div className="mb-4">
            <label className="block mb-2 font-medium">Select City</label>
            <select className="w-full p-3 rounded-full bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500">
              <option>Select City</option>
              <option>Mumbai</option>
              <option>Pune</option>
              <option>Indore</option>
              <option>Surat</option>
            </select>
          </div>

          {/* Area of Construction */}
          <div className="text-center mb-3">Area of Construction:</div>
          <div className="flex justify-center items-center gap-4 mb-4">
            <label className="flex items-center gap-2">
              <input type="radio" name="unit" defaultChecked />
              Sq. Feet
            </label>
            <label className="flex items-center gap-2">
              <input type="radio" name="unit" />
              Sq. Meter
            </label>
          </div>

          {/* Total Area */}
          <div className="mb-4">
            <label className="block mb-2 font-medium">Total Area</label>
            <input
              type="number"
              placeholder="Enter Total Area"
              className="w-full p-3 rounded-full bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
        </div>

        {/* Button */}
        <div className="flex justify-center mt-6">
          <button className="bg-red-600 text-white font-semibold px-8 py-2 rounded-full hover:bg-red-700 transition">
            Next
          </button>
        </div>
      </div>

      {/* Right Card - Loan Cost Calculator */}
      <div className="bg-[#012b63] text-white p-8 rounded-xl w-full max-w-md shadow-lg flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold text-center mb-6">
            Loan Cost Calculator
          </h2>

          {/* Loan Amount */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-semibold">
              LOAN AMOUNT
            </label>
            <input
              type="range"
              min="50000"
              max="2000000"
              step="1000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-red-600"
            />
            <div className="text-right text-sm mt-1">
              ₹{loanAmount.toLocaleString()}
            </div>
          </div>

          {/* Tenure */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-semibold">
              TENURE (YEARS)
            </label>
            <input
              type="range"
              min="1"
              max="30"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full accent-red-600"
            />
            <div className="text-right text-sm mt-1">{tenure}</div>
          </div>

          {/* Interest Rate */}
          <div className="mb-4">
            <label className="block mb-2 text-sm font-semibold">
              INTEREST RATE (% P.A.)
            </label>
            <input
              type="range"
              min="5"
              max="20"
              step="0.1"
              value={interestRate}
              onChange={(e) => setInterestRate(Number(e.target.value))}
              className="w-full accent-red-600"
            />
            <div className="text-right text-sm mt-1">{interestRate}%</div>
          </div>

          {/* Results */}
          <div className="border-t border-gray-400 pt-4 mt-2 space-y-1 text-sm">
            <p>Principal Amount: ₹{loanAmount.toLocaleString()}</p>
            <p>Interest Amount: ₹{interestAmount.toFixed(2)}</p>
            <p>Total Payable: ₹{totalAmountPayable.toFixed(2)}</p>
          </div>
        </div>

        {/* EMI Box */}
        <div className="bg-blue-700 rounded-lg p-4 mt-6 text-center">
          <p className="text-sm">Monthly EMI</p>
          <p className="text-2xl font-bold">₹ {emi.toFixed(2)}</p>
        </div>
      </div>
    </section>
  );
}

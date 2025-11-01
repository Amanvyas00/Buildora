"use client";
import { useState } from "react";
import { FaHome, FaQrcode } from "react-icons/fa";

export default function page() {
  const [activeTab, setActiveTab] = useState("bank");

  const bankDetails = [
    { label: "Account Holder Name", value: "JOHN DOE ENTERPRISES" },
    { label: "Account No", value: "12345678901234" },
    { label: "IFSC", value: "HDFC0001234" },
    { label: "Bank Name", value: "HDFC BANK" },
    { label: "Branch", value: "MG Road Branch" },
    { label: "City", value: "Mumbai" },
    { label: "GST NO.", value: "22ABCDE1234F1Z2" },
    { label: "PAN NO.", value: "ABCDE1234F" },
    { label: "UPI Id", value: "9876543210@upi" },
    { label: "PhonePe/GooglePay/Paytm No.", value: "9876543210" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-16 px-4">
      <div className="w-full max-w-6xl bg-white shadow-md rounded-lg flex flex-col md:flex-row overflow-hidden">
        {/* Sidebar */}
        <div className="w-full md:w-1/4 bg-gray-200">
          <h2 className="text-lg font-semibold px-6 py-4 border-b border-gray-300">
            PAY WITH
          </h2>

          <div
            onClick={() => setActiveTab("bank")}
            className={`flex items-center px-6 py-3 cursor-pointer ${
              activeTab === "bank"
                ? "bg-blue-700 text-white"
                : "hover:bg-gray-300 text-gray-700"
            }`}
          >
            <FaHome className="mr-2" /> Bank
          </div>

          <div
            onClick={() => setActiveTab("qr")}
            className={`flex items-center px-6 py-3 cursor-pointer ${
              activeTab === "qr"
                ? "bg-blue-700 text-white"
                : "hover:bg-gray-300 text-gray-700"
            }`}
          >
            <FaQrcode className="mr-2" /> QR Codes
          </div>
        </div>

        {/* Right Section */}
        <div className="w-full md:w-3/4 p-6">
          {activeTab === "bank" ? (
            <>
              <h2 className="text-xl font-bold text-center text-blue-800 mb-6">
                Bank Details To Pay
              </h2>

              <table className="w-full border border-gray-300 text-sm">
                <tbody>
                  {bankDetails.map((detail, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? "bg-blue-50" : "bg-white"}
                    >
                      <td className="border border-gray-300 px-4 py-2 font-semibold text-gray-700">
                        {detail.label}
                      </td>
                      <td className="border border-gray-300 px-4 py-2 text-gray-700">
                        {detail.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full">
              <h2 className="text-xl font-bold text-blue-800 mb-4">
                QR Codes Payment
              </h2>
              <p className="text-gray-600">
                Scan the QR code below to make your payment securely.
              </p>
              <div className="mt-6 bg-gray-200 w-48 h-48 flex items-center justify-center text-gray-500 font-semibold">
                QR CODE
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

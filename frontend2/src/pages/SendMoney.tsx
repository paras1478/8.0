import React, { useState } from "react";
import { FiUser, FiPhone, FiEdit3, FiSend } from "react-icons/fi";

interface SendMoney {
  onSend?: (recipient: string, amount: number, note?: string) => void;
}

const SendMoney: React.FC<SendMoney> = ({ onSend }) => {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!recipient || !amount) {
      setError("Please enter recipient and amount.");
      return;
    }

    if (amount <= 0) {
      setError("Amount must be greater than zero.");
      return;
    }

    setError("");
    if (onSend) {
      onSend(recipient, Number(amount), note);
    }

    // Reset form
    setRecipient("");
    setAmount("");
    setNote("");
  };
  
  return (
  <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
    <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">
        
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Recipient */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Recipient (Phone number or UPI ID)
          </label>
          <div className="flex items-center border border-gray-300 rounded-md px-3">
            <FiUser className="text-gray-400 mr-2" />
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="9876543210 or name@upi"
              className="w-full py-2 text-gray-700 text-center focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
            />
          </div>
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Amount (₹)
          </label>
          <div className="flex items-center border border-gray-300 rounded-md px-3">
            <FiPhone className="text-gray-400 mr-2" />
            <input
              type="number"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value === "" ? "" : Number(e.target.value))
              }
              placeholder="Enter amount"
              className="w-full py-2 text-gray-700 text-center focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
            />
          </div>
        </div>

        {/* Note */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Note (optional)
          </label>
          <div className="flex items-center border border-gray-300 rounded-md px-3">
            <FiEdit3 className="text-gray-400 mr-2" />
            <input
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="For example: Dinner payment"
              className="w-full py-2 text-gray-700 text-center focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-md"
            />
          </div>
        </div>

        {error && (
          <p className="text-sm text-red-500 text-center">{error}</p>
        )}

        {/* Button */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white font-semibold py-2.5 rounded-lg shadow-md hover:bg-blue-700 hover:shadow-lg transition-all"
        >
          <FiSend />
          Send Money
        </button>
      </form>
    </div>
  </div>
);


};

export default SendMoney;

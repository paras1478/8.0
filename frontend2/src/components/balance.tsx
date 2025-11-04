import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Balance() {
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3000/balance")
      .then((res) => {
        setBalance(res.data.balance);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="text-gray-700 font-medium">
      Your Balance: {loading ? "Loading..." : balance !== null ? `₹${balance}` : "Error fetching balance"}
    </div>
  );
}

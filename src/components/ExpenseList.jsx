import React, { useState, useEffect } from "react";

export default function ExpensesList() {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Fetch token
        const tokenResponse = await fetch("http://localhost:8000/api/token/", {
          method: 'POST',
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
          },
          body: JSON.stringify({
            username: "testUser4",
            password: "testpass123!",
          }),
        });

        if (!tokenResponse.ok) {
          throw new Error("Failed to fetch token");
        }

        const tokenData = await tokenResponse.json();

        // Adjust this based on your API response shape:
        // e.g. tokenData.access or tokenData.token
        const accessToken = tokenData.token || tokenData.access;

        if (!accessToken) {
          throw new Error("Token not found in response");
        }

        // 2. Fetch expenses with token
        const expensesResponse = await fetch("http://localhost:8000/expenses/", {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });

        if (!expensesResponse.ok) {
          throw new Error("Failed to fetch expenses");
        }

        const expensesData = await expensesResponse.json();

        setExpenses(expensesData);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);


  if (loading) return <p>Loading expenses...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Expenses</h2>
      <ul>
        {expenses.map((expense) => (
          <li key={expense.id}>
            {expense.group_name}: <strong>{expense.payer_name}</strong> paid for {expense.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

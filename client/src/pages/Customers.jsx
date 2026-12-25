import { useEffect, useState } from "react";

export default function Customers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetch("/api/customers")
      .then((res) => res.json())
      .then(setCustomers)
      .catch(console.error);
  }, []);

  return (
    <main>
      
      <h2>Customers</h2>
      <ul>
        {customers.map((c) => (
          <li key={c.id}>{c.name} ({c.phone})</li>
        ))}
      </ul>
    </main>
  );
}
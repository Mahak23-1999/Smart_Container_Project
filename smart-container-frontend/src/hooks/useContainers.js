import { useEffect, useState } from "react";

export default function useContainers() {
  const [containers, setContainers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://localhost:5000/containers");

        if (!res.ok) return;

        const data = await res.json();
        setContainers(data);
      } catch (err) {
        console.log("Fallback data used");

        setContainers([
          { id: 1, weight: 2.5 },
          { id: 2, weight: 1.2 },
          { id: 3, weight: 0.9 },
          { id: 4, weight: 2.0 },
          { id: 5, weight: 3.1 }
        ]);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);
  }, []);

  return containers;
}
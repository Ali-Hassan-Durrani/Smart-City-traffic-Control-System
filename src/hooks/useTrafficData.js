import { useState, useCallback } from 'react';

export function useTrafficData() {
    const [data, setData] = useState(null);

    // This function calls the backend and returns ONLY the factor
    const fetchFromBackend = useCallback(async (algorithm, traffic) => {
        try {
            const res = await fetch('http://localhost:8000/predict', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ algorithm, traffic })
            });

            if (!res.ok) throw new Error('Backend request failed');

            const json = await res.json();
            setData(json); // Store the full response if needed for debug/display
            return json.factor; // *** Only return the calculated factor ***
        } catch (err) {
            console.error('Error fetching prediction from backend:', err);
            // Return null or 1.0 to handle a temporary disconnection gracefully
            return null; 
        }
    }, []);

    return { data, fetchFromBackend };
}
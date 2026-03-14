import { useEffect, useState } from "react";

function Bai2LoadingError() {
    const [result, setResult] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const url = "https://jsonplaceholder.typicode.com/users";

        const fecthData = async () => {
            try {
                const res = await fetch(url);
                const data = await res.json();
                setResult(data);
            } catch (error) {
                setError(error);
            }finally {
                setLoading(false);
            }
        }
        setTimeout(() => {
            fecthData();
        }, 5000);
    }, []);

    return (
        <>
            <h1>Loading Data</h1>
            {loading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            {!loading && !error && (
                <>
                    {result.map((item) => (
                        <div key={item.id}>
                            <h2>{item.name}</h2>
                            <p>{item.email}</p>
                        </div>
                    ))}
                </>
            )}
        </>
    )
}

export default Bai2LoadingError;
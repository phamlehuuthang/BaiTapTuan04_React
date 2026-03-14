import { useEffect, useState } from "react";

function Bai3_NhapIDUser() {
    const [id, setID] = useState("");
    const [result, setResult] = useState(null);

    // dùng async await
    useEffect(() => {
        if (!id) return;

        if (id < 1 || id > 10) {
            return;
        }

        fetch("https://jsonplaceholder.typicode.com/users/" + id)
        .then((respone) => {
            return respone.json();
        }).then((data) => {
            setResult(data);
        });
    }, [id]);

    return (
        <>
            <h2>Bài 3 - Dynamic Fetch</h2>

            <input type="number" 
            placeholder="Nhập ID từ 1 -> 10" 
            value={id} 
            onChange={(e) => setID(e.target.value)} />

            { result && (
                <div>
                    <p>Name: {result.name}</p>
                    <p>Email: {result.email}</p>
                    <p>Website: {result.website}</p>
                </div>
            )}
        </>
    )
}

export default Bai3_NhapIDUser;
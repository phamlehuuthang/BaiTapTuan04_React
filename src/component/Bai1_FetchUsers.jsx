import { useEffect, useState } from "react";

function Bai1_FetchUsers() {
    const [result, setResult] = useState([]);

    // var res = fetch("https://jsonplaceholder.typicode.com/users");

    // cách làm bình thường
    // res.then((response) => {
    //     return response.json();
    // }).then((dataFecth) => {
    //     setResult(dataFecth);
    // })

    // dùng useEffect dependency[]
    // useEffect (() => {
    //     fetch("https://jsonplaceholder.typicode.com/users")
    //     .then((respone) => {
    //         return respone.json();
    //     }).then((data) => {
    //         setResult(data);
    //     });
    // }, []); // [] chỉ chạy 1 lần khi component được render lần đầu tiên

    // dùng async await
    useEffect(() => {
        const fecthData = async () => {
            const res = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await res.json();
            setResult(data);
        }
        fecthData();

        // async function fecthData() {
        //     const res = await fetch("https://jsonplaceholder.typicode.com/users");
        //     const data = await res.json();
        //     setResult(data);
        //như nhau nhưng cách viết trên gọn hơn
        // }
        // fecthData();
    }, []);

    return (
          <>
            <h1>Fetch API</h1>
            {
              result.map((item) => {
                return (
                  <div key={item.id}>
                    <h2>{item.name}</h2>
                    <p>{item.email}</p>
                  </div>
                )
              })
            }
          </>
        )
}

export default Bai1_FetchUsers;
import {useState } from 'react'
import './App.css'
import Bai1_FetchUsers from './component/Bai1_FetchUsers';
import Bai2LoadingError from './component/Bai2_FetchUsersWithState';
import Bai3_NhapIDUser from './component/Bai3_DynamicFetch';
import Bai4_SearchFilter from './component/Bai4_SearchFilter';
import Bai5_CRUD from './component/Bai5_CRUD';

function App() {
  const [page, setPage] = useState("bai1");

  return (
    <>
      <h1>React Fetch Exercises</h1>
      <button onClick={() =>{ setPage("bai1")}}>Bài 1</button>
      <button onClick={() => setPage("bai2")}>Bài 2</button>
      <button onClick={() => setPage("bai3")}>Bài 3</button>
      <button onClick={() => setPage("bai4")}>Bài 4</button>
      <button onClick={() => setPage("bai5")}>Bài 5</button>

      {page === "bai1" && <Bai1_FetchUsers />}
      {page === "bai2" && <Bai2LoadingError />}
      {page === "bai3" && <Bai3_NhapIDUser />}
      {page === "bai4" && <Bai4_SearchFilter />}
      {page === "bai5" && <Bai5_CRUD />}
    </>
  )
// Bài 1
  // cách làm bình thường 
  // res.then((response)=>{
  //   return response.json();
  // }).then((dataFecth)=>{
  //   dataFetch(dataFecth);
  // })

  // dùng useEffect dependency[]
  // useEffect(() => {
  //   var url = "https://jsonplaceholder.typicode.com/users"
  //   var res = fetch(url);
  //   res.then((respone) => {
  //     return respone.json();
  //   }).then((data) => {
  //     dataFetch(data);
  //   })
  // }, []) // [] chỉ chạy 1 lần khi component được render lần đầu tiên

  // dùng async await
  // useEffect(() => {
  //   var url = "https://jsonplaceholder.typicode.com/users"
    
  //   const fetchData = async () => {
  //     const res = await fetch(url);

  //     const data = await res.json();
  //     dataFetch(data);
  //   };

  //   fetchData();
  // }, [])

  // return (
  //   <>
  //     <h1>Fetch API</h1>
  //     {
  //       result.map((item) => {
  //         return (
  //           <div key={item.id}>
  //             <h2>{item.name}</h2>
  //             <p>{item.email}</p>
  //           </div>
  //         )
  //       })
  //     }
  //   </>
  // )

  // Bài 2 Loading và Error State
  // var url = "https://jsonplaceholder.typicode.com/users"

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try{
  //       const res = await fetch(url);
  //       const data = await res.json();
  //       dataFetch(data);
  //     }catch(error){
  //       setError(error.message);
  //     }finally{
  //       setLoading(false);
  //       console.log("Đã hoàn thành việc lấy dữ liệu");
  //     }
  //   } 
  //   setTimeout(() => {
  //     fetchData();
  //   }, 5000);
  // }, [])

  // return (
  //   <>
  //     <h1>Loading Data</h1>
  //     {loading && <p>Loading...</p>}
  //     {error && <p>{error}</p>}
  //     {!loading && !error && (
  //       <>
  //         {result.map((item) => (
  //           <div key={item.id}>
  //             <h2>{item.name}</h2>
  //             <p>{item.email}</p>
  //           </div>
  //         ))}
  //       </>
  //     )}
  //   </>
  // )

  // Bài 3: Fetch theo tham số (Dynamic Fetch)
}

export default App

import { useState, useEffect } from "react";

function Bai4_SearchFilter() {
    const [post, setPost] = useState([]); // dùng để lưu dữ liệu sau khi fetch
    const [filterPost, setFilterPost] = useState([]); // dùng để lưu dữ liệu sau khi filter
    const [search, setSearch] = useState(""); // dùng để lưu giá trị tìm kiếm

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then((respone) => {
            return respone.json();
        }).then((data) => {
            setPost(data);
            setFilterPost(data);
        });
    }, []) // [] chỉ chạy 1 lần khi component được render lần đầu tiên

    const timKiem = (e) => {
        setSearch(e); // cập nhật giá trị tìm kiếm vào state search

        const ketQuaLoc = post.filter((item) => 
            item.title.toLowerCase().includes(e));
        
        setFilterPost(ketQuaLoc);
    }

    return (
        <>
            <h2>Search Posts</h2>

            <input type="text" placeholder="Tìm kiếm" value={search} onChange={(e) => timKiem(e.target.value)}/>

            {filterPost.map((item) => (
                <div key={item.id}>
                     <p>{item.title}</p>
                </div>
            ))}
        </>
    );
}

export default Bai4_SearchFilter;
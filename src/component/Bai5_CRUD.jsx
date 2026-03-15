import { useEffect,useState } from "react";

function Bai5_CRUD() {
    const API = "http://localhost:3001/todos"

    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState("");

    // Get todos tức là lấy dữ liệu từ API về và lưu vào state todos
    useEffect(() => {
        fetch(API).then((res) => {
            return res.json();
        }).then((data) => {
            setTodos(data);
        })
    }, []); // [] chỉ chạy 1 lần khi component được render lần đầu tiên

    // Post todo tức là thêm mới một todo vào API
    const addTodo = () => {
        
        fetch(API, {
            method: "POST", // phương thức POST để thêm mới dữ liệu
            headers:{ // headers để xác định kiểu dữ liệu gửi đi là JSON
                "Content-Type": "application/json"// định dạng dữ liệu gửi đi là JSON
            },
            body: JSON.stringify({ // body là phần dữ liệu gửi đi, JSON.stringify để chuyển đổi đối tượng JavaScript thành chuỗi JSON
                title: title, // title là giá trị của state title, tức là tiêu đề của todo mới
                completed: false // completed là trạng thái hoàn thành của todo mới, mặc định là false
            })
        }).then((res) => {
            return res.json();
        }).then((data) => {
            setTodos([...todos, data]); // cập nhật state todos bằng cách thêm todo mới vào mảng todos hiện tại
            setTitle(""); // reset lại giá trị của state title sau khi thêm mới todo
        })
    };

    // Delete todo tức là xóa một todo khỏi API
    const deleteTodo = (id) => {
        fetch(`${API}/${id}`, {
            method: "DELETE" // phương thức DELETE để xóa dữ liệu
        }).then(()=>{
            setTodos(todos.filter((item) => item.id !== id));
        })
    };

    return (
        <>
            <h2>Todo CRUD</h2>
            {/* Form thêm */}

           <form onSubmit={addTodo}>
                <input type="text" 
                placeholder="Nhập tiêu đề todo" 
                value={title} 
                onChange={(e) => setTitle(e.target.value)}/>

                <button type="submit">Thêm</button>
           </form>

            {/* Danh sách todo */}
            {todos.map((item) => (
                <div key={item.id}>
                    <p>{item.title}</p>
                    <button onClick={() => deleteTodo(item.id)}>Xóa</button>
                </div>
            ))}


        </>
    )
}



export default Bai5_CRUD;
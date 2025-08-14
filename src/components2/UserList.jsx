import { useState } from "react"

function UserList() {
    const [names, setNames] = useState([])
    const [newName, setNewName] = useState("")

    const addName = () => {
        if (newName.trim() === "") return
        const name = {
            id: Date.now(),
            text: newName
        }
        setNames([...names, name])
        setNewName("")
    }

    const deleteName = (id) => {
        setNames(names.filter((name) => name.id !== id))
    }


    return (
        <>
            <h1>Bài tập 2 - Quản lý danh sách tên:</h1>
            <input
                type="text"
                placeholder="Nhập tên..."
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addName()}
            /><br/>
            <ul>
                {names.map((name) => (
                    <li key={name.id}>
                        <span>{name.text}</span>
                        <button onClick={() => deleteName(name.id)}>Xóa</button>
                    </li>
                ))}
            </ul>
        </>
    )
}

export default UserList
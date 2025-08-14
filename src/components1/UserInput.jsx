import { useState } from "react";
import UserInfo from './UserInfo'

function UserInput() {
    const [name, setName] = useState("");
    const [age, setAge] = useState();

    return (
        <>
            <h1>Bài tập 1 - Props:</h1><br/>
            <input
                type="text"
                placeholder="Nhập tên..."
                value={name}
                onChange={(e) => setName(e.target.value)}
            /><br/>
            <input
                type="number"
                min={0}
                placeholder="Nhập tuổi..."
                value={age}
                onChange={(e) => setAge(e.target.value)}
            /><br/>
            <UserInfo name={name} age={age}/>
        </>
    )
}

export default UserInput
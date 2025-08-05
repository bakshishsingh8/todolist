import { useState } from "react";

function TodoList() {
    const [task, setTask] = useState("");
    const [list, setList] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editIndex, setEditIndex] = useState(null);
    const [showList, setShowList] = useState(true);// ⬅️ New state to toggle list

    const handleAddOrEdit = () => {
        if (task.trim() === "") return;

        if (isEditing) {
            const updatedList = [...list];
            updatedList[editIndex].text = task;
            setList(updatedList);
            setIsEditing(false);
            setEditIndex(null);
        } else {
            setList([...list, { text: task, completed: false }]);
        }

        setTask("");
    };

    const handleEdit = (index) => {
        setTask(list[index].text);
        setIsEditing(true);
        setEditIndex(index);
    };

    const handleDelete = (index) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this task?");
        if (confirmDelete) {
            const updatedList = [...list];
            updatedList.splice(index, 1);
            setList(updatedList);
        }
    };

    const handleToggle = (index) => {
        const updatedList = [...list];
        updatedList[index].completed = !updatedList[index].completed;
        setList(updatedList);
    };

    const handleClearAll = () => {
        setList([]);
    };
    const handleDeleteSelected = () => {
        const confirmDelete = window.confirm("Are you sure you want to delete selected tasks?");
        if (confirmDelete) {
            const updatedList = list.filter(item => !item.completed);
            setList(updatedList);
        }
    };

    const selectedCount = list.filter(item => item.completed).length;

    return (
        <div className="first-container">
            <h2>Todo List</h2>

            {/* ✅ Input with prefix and suffix buttons */}
            <div className="input-wrapper">
                {/* Prefix: Toggle list visibility */}
                <button className="prefix-button" onClick={() => setShowList(!showList)} >
                    {showList ? "☰" : "☰"}
                </button>

                <input
                    className="input-with-button"
                    type="text"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Enter a task"
                />

                {/* Suffix: Add or Edit Task */}
                <button className="inside-button" onClick={handleAddOrEdit}>
                    {isEditing ? "✅" : "➕"}
                </button>
            </div>

            {/* ✅ Conditionally render list */}
            {showList && (
                <ul className="unorderlist" style={{ listStyle: "none", padding: 0 }}>
                    {list.map((item, index) => (
                        <li className="list" key={index}>
                            <input
                                className="checkbox-container"
                                type="checkbox"
                                checked={item.completed}
                                onChange={() => handleToggle(index)}
                            />


                            <span
                                title={item.text}
                                style={{
                                    textDecoration: item.completed ? "line-through" : "none",
                                    marginLeft: "14px", width: "80%",
                                    flexGrow: 1,
                                }}
                            >
                                {item.text}
                            </span>

                            <button
                                className="button2"
                                onClick={() => handleEdit(index)}
                                style={{ marginRight: "5px", marginLeft: "20px", background: "skyblue" }}
                            >
                                ✏️
                            </button>
                            <button
                                className="button2"
                                style={{ marginRight: "5px", background: "red", color: "white", minWidth: "50px" }}
                                onClick={() => handleDelete(index)}

                            >
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            <div className="delete-container">
                {/* ✅ Delete Selected Button */}
                {selectedCount > 0 && showList && (
                    <button
                        className="delete"
                        onClick={handleDeleteSelected}
                    >
                        Delete Selected ({selectedCount})
                    </button>
                )}
                {/* ✅ Clear All */}
                {list.length > 0 && showList && (
                    <button
                        className="clear-all"
                        onClick={handleClearAll}
                    >
                        Clear All
                    </button>
                )}
            </div >
        </div>
    );
}

export default TodoList;
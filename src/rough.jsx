// import { useState } from "react";

// function TodoList() {
//     const [task, setTask] = useState("");
//     const [list, setList] = useState([]);
//     const [isEditing, setIsEditing] = useState(false);
//     const [editIndex, setEditIndex] = useState(null);
//     const [showList, setShowList] = useState(true);

//     const handleAddOrEdit = () => {
//         if (task.trim() === "") return;

//         if (isEditing) {
//             const updatedList = [...list];
//             updatedList[editIndex].text = task;
//             setList(updatedList);
//             setIsEditing(false);
//             setEditIndex(null);
//         } else {
//             setList([...list, { text: task, completed: false }]);
//         }

//         setTask("");
//     };

//     const handleEdit = (index) => {
//         setTask(list[index].text);
//         setIsEditing(true);
//         setEditIndex(index);
//     };

//     const handleDelete = (index) => {
//         const confirmDelete = window.confirm("Are you sure you want to delete this task?");
//         if (confirmDelete) {
//             const updatedList = [...list];
//             updatedList.splice(index, 1);
//             setList(updatedList);
//         }
//     };

//     const handleToggle = (index) => {
//         const updatedList = [...list];
//         updatedList[index].completed = !updatedList[index].completed;
//         setList(updatedList);
//     };

//     const handleClearAll = () => {
//         setList([]);
//     };

//     return (

//         // style={{ maxWidth: "400px", margin: "auto", padding: "20px" }}
//         <div className="first-container">
//             <h2>Todo List</h2>

//             <div className="input-wrapper">
//                 <button className="prefix-button" onClick={() => setShowList(!showList)}>
//                     {showList ? "👁️" : "🚫"}
//                 </button>
//                 <input
//                     className="input-with-button"
//                     type="text"
//                     value={task}
//                     onChange={(e) => setTask(e.target.value)}
//                     placeholder="Enter a task"
//                 />
//                 <button className="inside-button" onClick={handleAddOrEdit}>
//                     {isEditing ? "✎" : "➕"}
//                 </button>
//             </div>
//             {/* <div className="input-section">
//                 <input className="input-container"
//                     type="text"
//                     value={task}
//                     onChange={(e) => setTask(e.target.value)}
//                     placeholder="Enter a task"

//                 />


//                 <button className="button1" onClick={handleAddOrEdit}>
//                     {isEditing ? "Edit Task" : "Add Task"}
//                 </button>
//             </div> */}


//             {/* <div class="nav-search ">
//                 <select class="search-select">
//                     <option>All</option>
//                 </select>
//                 <input placeholder="Search Amazon" class="search-input" />
//                 <div class="search-icon">
//                     <i class="fa-solid fa-magnifying-glass"></i>
//                 </div>
//             </div> */}

//             <ul className="unorderlist" style={{ listStyle: "none", padding: 0 }}>
//                 {list.map((item, index) => (
//                     <li className="list" key={index} >
//                         <input className="checkbox-container"
//                             type="checkbox"
//                             checked={item.completed}
//                             onChange={() => handleToggle(index)}


//                         />
//                         <span
//                             style={{
//                                 textDecoration: item.completed ? "line-through" : "none",
//                                 marginLeft: "8px",
//                                 flexGrow: 1,
//                             }}
//                         >
//                             {item.text}
//                         </span>
//                         <button className="button2" onClick={() => handleEdit(index)} style={{ marginRight: "5px" }}>
//                             Edit
//                         </button>
//                         <button className="button2" onClick={() => handleDelete(index)} style={{ background: "red", color: "white" }}>
//                             Delete
//                         </button>
//                     </li>
//                 ))}
//             </ul>

//             {list.length > 0 && (
//                 <button
//                     onClick={handleClearAll}
//                     style={{ marginTop: "10px", background: "darkred", color: "white" }}
//                 >
//                     Clear All
//                 </button>
//             )}
//         </div>
//     );
// }

// export default TodoList;





// * {
// margin: 0;
// }

// .first-container {
//   font-size: 23px;
//   max-width: 950px;
//   margin-left: 18pc;
//   background-color: rgb(219, 192, 246);
//   border-radius: 20px;
//   box-shadow: rgba(0, 0, 0, 0.17) 0px -23px 25px 0px inset, rgba(0, 0, 0, 0.15) 0px -36px 30px 0px inset, rgba(0, 0, 0, 0.1) 0px -79px 40px 0px inset, rgba(0, 0, 0, 0.06) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px;
//   min-height: 200px;
//   max-height: 400pc;
// }

// .first-container h2 {
//   text-align: center;
//   font-family: cursive;
//   padding-top: 10px;
// }

// .input-container {
//   width: 600px;
//   height: 40px;
//   font-size: large;
//   border-radius: 7px;
// }

// .checkbox-container {
//   background-color: #7fd248;
// }

// .button2 {
//   border: 2px solid black;
//   height: 30px;
//   border-radius: 6px;
//   transition: transform 0.1s;
// }

// .button2:hover {
//   background-color: #7fd248;
//   transform: translateX(-4px);
//   transform: translateY(-4px);
// }

// .unorderlist {
//   max-width: 100pc;
//   max-height: 500pc;
//   margin-left: 70px;
//   overflow-y: scroll;
//   overflow-x: hidden;
//   max-height: 400px;
//   margin-right: 10px;
// }

// .list {
//   border: 2px solid white;
//   margin: 10px 0;
//   display: flex;
//   align-items: center;
//   font-size: 20px;
//   border-radius: 10px;
//   background-color: #e7e198b1;
//   min-height: 40px;
//   max-width: 750px;
//   margin-left: 30px;
//   box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
// }

// .input-wrapper {
//   margin-left: 175px;
//   position: relative;
//   width: 100%;
//   max-width: 600px;
// }

// .input-with-button {
//   width: 100%;
//   padding: 10px 40px 10px 12px;
//   font-size: 16px;
//   box-sizing: border-box;
//   height: 55px;
//   border-radius: 9px;
//   box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
//   border: 2.5px solid black;
// }

// .inside-button {
//   position: absolute;
//   right: 8px;
//   top: 50%;
//   width: 80px;
//   height: 40px;
//   transform: translateY(-50%);
//   font-size: 30px;
//   border: none;
//   background-color: #7f9cba;
//   color: white;
//   cursor: pointer;
//   border-radius: 9px;
//   box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
// }

// .inside-button:hover {
//   background-color: #7fd248;
// }

// .input-with-button {
//   flex: 1;
//   padding: 10px 86px 10px 36px;
//   font-size: 16px;
//   box-sizing: border-box;
//   background-color: white;
// }

// .prefix-button,
// .inside-button {
//   position: absolute;
//   top: 50%;
//   transform: translateY(-50%);
//   border: none;
//   border-radius: 4px;
//   cursor: pointer;
// }

// .prefix-button {
//   left: 5px;
//   background-color: white;
//   font-size: 20px;
// }

// .clear-all {
//   border: 2px solid rgb(17, 17, 17);
//   display: flex;
//   justify-self: center;
//   width: 120px;
//   height: 40px;
//   font-size: large;
//   padding-left: 24px;
//   padding-top: 9px;
//   margin-bottom: 10px;
//   border-radius: 9px;
//   background-color: red;
//   color: white;
//   transition: transform 0.3s;
// }

// .clear-all:hover {
//   background-color: #7fd248;
//   transform: translateX(-4px);
//   transform: translateY(-4px);
// }

// .delete-container{
//   display: flex ;
//   justify-content: space-evenly;
//   gap: 190px;
// }

// .delete{
//   border: 2px solid rgb(17, 17, 17);
//   display: flex;
//   justify-self: center;
//   width: 190px;
//   height: 40px;
//   font-size: large;
//   margin-right: 100px;
//   padding-left: 24px;
//   padding-top: 9px;
//   margin-bottom: 10px;
//   border-radius: 9px;
//   background-color: red;
//   color: white;
//   transition: transform 0.3s;
// }

// .delete:hover {
//   background-color: #7fd248;
//   transform: translateX(-4px);
//   transform: translateY(-4px);
// }


// this code is that code which is import after all the setups /////////////////////////////////////////////////////////////

// * {
//   margin: 0;
//   box-sizing: border-box;
// }

// body {
//   font-family: Arial, sans-serif;
//   padding: 10px;
// }

// .first-container {
//   /* font-size: 1.2rem;
//   max-width: 95%;
//   margin: auto;
//   background-color: rgb(219, 192, 246);
//   border-radius: 20px; */
//   font-size: 23px;
//   max-width: 950px;
//   margin-left: 18pc;
//   background-color: rgb(219, 192, 246);
//   border-radius: 20px;
//    min-height: 200px;
//   max-height: 400pc;

//   box-shadow: rgba(0, 0, 0, 0.17) 0px -23px 25px 0px inset,
//               rgba(0, 0, 0, 0.15) 0px -36px 30px 0px inset,
//               rgba(0, 0, 0, 0.1) 0px -79px 40px 0px inset,
//               rgba(0, 0, 0, 0.06) 0px 2px 1px,
//               rgba(0, 0, 0, 0.09) 0px 4px 2px,
//               rgba(0, 0, 0, 0.09) 0px 8px 4px,
//               rgba(0, 0, 0, 0.09) 0px 16px 8px,
//               rgba(0, 0, 0, 0.09) 0px 32px 16px;
//   min-height: 200px;
// }

// .first-container h2 {
//   text-align: center;
//   font-family: cursive;
//   padding: 10px 0;
// }

// .input-container {
//   width: 100%;
//   max-width: 600px;
//   height: 40px;
//   font-size: large;
//   border-radius: 7px;
// }

// .checkbox-container {
//   background-color: #7fd248;
// }

// .button2 {
//   border: 2px solid black;
//   height: 30px;
//   border-radius: 6px;
//   transition: transform 0.1s;
// }

// .button2:hover {
//   background-color: #7fd248;
//   transform: translateY(-4px);
// }

// .unorderlist {
// max-width: 100pc;
//   max-height: 500pc;
//   margin-left: 70px;
//   overflow-y: scroll;
//   overflow-x: hidden;
//   max-height: 400px;
//   margin-right: 10px;
// }
  /* max-width: 100%;
  max-height: 400px;
  margin: 0 auto;
  overflow-y: auto;
  overflow-x: hidden;
} */

// .list {

//   border: 2px solid white;
//    margin: 10px 0;
//    display: flex;
//    align-items: center;
//    font-size: 20px;
//    border-radius: 10px;
//    background-color: #e7e198b1;
//    min-height: 40px;
//    max-width: 750px;
//    margin-left: 30px;
  /* border: 2px solid white;
  margin: 10px auto;
  display: flex;
  align-items: center;
  font-size: 1rem;
  border-radius: 10px;
  background-color: #e7e198b1;
  min-height: 40px;
  max-width: 95%; */
//    box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
//               rgba(0, 0, 0, 0.3) 0px 30px 60px -30px,
//               rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset; 
// }

// .input-wrapper {
//   margin: 20px auto;
//   position: relative;
//   width: 100%;
//   max-width: 600px;
// }

// .input-with-button {
//   width: 100%;
//   padding: 10px 86px 10px 36px;
//   font-size: 16px;
//   height: 55px;
//   border-radius: 9px;
//   border: 2.5px solid black;
//   background-color: white;
//   box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
//               rgba(0, 0, 0, 0.3) 0px 30px 60px -30px,
//               rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
// }

// .prefix-button,
// .inside-button {
//   position: absolute;
//   top: 50%;
//   transform: translateY(-50%);
//   border: none;
//   border-radius: 4px;
//   cursor: pointer;
// }

// .prefix-button {
//   left: 5px;
//   background-color: white;
//   font-size: 20px;
// }

// .inside-button {
//   right: 8px;
//   width: 80px;
//   height: 40px;
//   font-size: 20px;
//   background-color: #7f9cba;
//   color: white;
//   border-radius: 9px;
//   box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
//               rgba(0, 0, 0, 0.3) 0px 30px 60px -30px,
//               rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
// }

// .inside-button:hover {
//   background-color: #7fd248;
// }

// .clear-all,
// .delete {
//   border: 2px solid rgb(17, 17, 17);
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   width: 120px;
//   height: 40px;
//   font-size: 1rem;
//   margin: 10px auto;
//   border-radius: 9px;
//   background-color: red;
//   color: white;
//   transition: transform 0.3s;
// }
// .delete{
//    border: 2px solid rgb(17, 17, 17);
//   display: flex;
//   justify-self: center;
//   width: 190px;
//   height: 40px;
//   font-size: large;
//   margin-right: 100px;
//   padding-left: 24px;
//   padding-top: 9px;
//   margin-bottom: 10px;
//   border-radius: 9px;
//   background-color: red;
//   color: white;
//   transition: transform 0.3s;
// }

// .clear-all:hover,
// .delete:hover {
//   background-color: #7fd248;
//   transform: translate(-4px, -4px);
// }

// .delete-container {
//   display: flex;
//   justify-content: center;
//   flex-wrap: wrap;
//   gap: 20px;
//   margin-top: 10px;
// }

/* ========================= */
/* 📱 Responsive Media Queries */
/* ========================= */

/* @media (max-width: 768px) {
  .input-wrapper,
  .input-container {
    max-width: 90%;
    }

  .input-with-button {
    padding: 10px 60px 10px 36px;
  }

  .inside-button {
    width: 60px;
    font-size: 16px;
  }

  .list {
    font-size: 0.95rem;
  }
}

@media (max-width: 480px) {
  .first-container {
    font-size: 1rem;
    padding: 10px;
  }

  .inside-button {
    width: 50px;
    font-size: 14px;
  }

  .input-with-button {
    padding-right: 56px;
  }

  .clear-all,
  .delete {
    width: 100px;
    height: 35px;
    font-size: 0.9rem;
  }
} */


/* ========================= */
/* 📱 Responsive Media Queries */
/* ========================= */

/* Tablet and below */
/* @media (max-width: 1024px) {
  .first-container {
    margin-left: auto;
    margin-right: auto;
    padding: 20px;
    max-width: 90%;
  }

  .input-container,
  .input-wrapper,
  .input-with-button,
  .unorderlist,
  .list {
    max-width: 90%;
    margin-left: auto;
    margin-right: auto;
  }

  .delete-container {
    gap: 50px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .delete {
    margin-right: 0;
  }
}

/* Mobile screens */
/* @media (max-width: 600px) {
  .first-container {
    font-size: 18px;
    border-radius: 12px;
  }

  .input-wrapper {
    margin-left: 0;
    padding: 0 10px;
  }

  .input-with-button {
    padding: 10px 60px 10px 36px;
    height: 45px;
    font-size: 14px;
  }

  .inside-button {
    width: 60px;
    height: 35px;
    font-size: 16px;
  }

  .prefix-button {
    font-size: 16px;
  }

  .list {
    font-size: 16px;
    padding: 10px;
    margin-left: auto;
    margin-right: auto;
  }

  .button2{
    min-width: 20px;
  }

  .clear-all,
  .delete {
    width: 100px;
    height: 35px;
    font-size: 14px;
    padding-left: 0;
    padding-top: 0;
    justify-content: center;
    align-items: center;
    text-align: center;
  }

  .delete-container {
    flex-direction: column;
    gap: 10px;
    align-items: center;
  }
}  */



// * {
//   margin: 0;
//   box-sizing: border-box;
// }

// body {
//   font-family: Arial, sans-serif;
//   padding: 10px;
// }

// .first-container {
//   font-size: 1.2rem;
//   max-width: 95%;
//   margin: auto;
//   background-color: rgb(219, 192, 246);
//   border-radius: 20px;
//   box-shadow: rgba(0, 0, 0, 0.17) 0px -23px 25px 0px inset,
//               rgba(0, 0, 0, 0.15) 0px -36px 30px 0px inset,
//               rgba(0, 0, 0, 0.1) 0px -79px 40px 0px inset,
//               rgba(0, 0, 0, 0.06) 0px 2px 1px,
//               rgba(0, 0, 0, 0.09) 0px 4px 2px,
//               rgba(0, 0, 0, 0.09) 0px 8px 4px,
//               rgba(0, 0, 0, 0.09) 0px 16px 8px,
//               rgba(0, 0, 0, 0.09) 0px 32px 16px;
//   min-height: 200px;
// }

// .first-container h2 {
//   text-align: center;
//   font-family: cursive;
//   padding: 10px 0;
// }

// .input-container {
//   width: 100%;
//   max-width: 600px;
//   height: 40px;
//   font-size: large;
//   border-radius: 7px;
// }

// .checkbox-container {
//   background-color: #7fd248;
// }

// .button2 {
//   border: 2px solid black;
//   height: 30px;
//   border-radius: 6px;
//   transition: transform 0.1s;
// }

// .button2:hover {
//   background-color: #7fd248;
//   transform: translate(-4px, -4px);
// }

// .unorderlist {
//   max-width: 100%;
//   max-height: 400px;
//   margin: 0 auto;
//   overflow-y: auto;
//   overflow-x: hidden;
// }

// .list {
//   border: 2px solid white;
//   margin: 10px auto;
//   display: flex;
//   align-items: center;
//   font-size: 1rem;
//   border-radius: 10px;
//   background-color: #e7e198b1;
//   min-height: 40px;
//   max-width: 95%;
//   box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
//               rgba(0, 0, 0, 0.3) 0px 30px 60px -30px,
//               rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
// }

// .input-wrapper {
//   margin: 20px auto;
//   position: relative;
//   width: 100%;
//   max-width: 600px;
// }

// .input-with-button {
//   width: 100%;
//   padding: 10px 86px 10px 36px;
//   font-size: 16px;
//   height: 55px;
//   border-radius: 9px;
//   border: 2.5px solid black;
//   background-color: white;
//   box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
//               rgba(0, 0, 0, 0.3) 0px 30px 60px -30px,
//               rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
// }

// .prefix-button,
// .inside-button {
//   position: absolute;
//   top: 50%;
//   transform: translateY(-50%);
//   border: none;
//   border-radius: 4px;
//   cursor: pointer;
// }

// .prefix-button {
//   left: 5px;
//   background-color: white;
//   font-size: 20px;
// }

// .inside-button {
//   right: 8px;
//   width: 80px;
//   height: 40px;
//   font-size: 20px;
//   background-color: #7f9cba;
//   color: white;
//   border-radius: 9px;
//   box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px,
//               rgba(0, 0, 0, 0.3) 0px 30px 60px -30px,
//               rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
// }

// .inside-button:hover {
//   background-color: #7fd248;
// }

// .clear-all,
// .delete {
//   border: 2px solid rgb(17, 17, 17);
//   display: flex;
//   justify-content: center;
//   align-items: center;
//   width: 120px;
//   height: 40px;
//   font-size: 1rem;
//   margin: 10px auto;
//   border-radius: 9px;
//   background-color: red;
//   color: white;
//   transition: transform 0.3s;
// }

// .clear-all:hover,
// .delete:hover {
//   background-color: #7fd248;
//   transform: translate(-4px, -4px);
// }

// .delete-container {
//   display: flex;
//   justify-content: center;
//   flex-wrap: wrap;
//   gap: 20px;
//   margin-top: 10px;
// }

/* ========================= */
/* 📱 Responsive Media Queries */
/* ========================= */

// @media (max-width: 768px) {
//   .input-wrapper,
//   .input-container {
//     max-width: 60%;
//   }

//   .input-with-button {
//     padding: 10px 60px 10px 36px;
//   }

//   .inside-button {
//     width: 60px;
//     font-size: 16px;
//   }

//   .list {
//     font-size: 0.95rem;
    
//   }
// }

// @media (max-width: 480px) {
//   .first-container {
//     font-size: 1rem;
//     padding: 10px;
//   }

//   .inside-button {
//     width: 50px;
//     font-size: 14px;
//   }

//   .input-with-button {
//     padding-right: 56px;
//   }

//   .clear-all,
//   .delete {
//     width: 100px;
//     height: 35px;
//     font-size: 0.9rem;
//   }
// }


//////////////////////////////////////////////////////////////////////////////////////////////////////////////////

/* * {
margin: 0;
font-family: cursive;
}

.first-container {
  top: 0%;
  font-size: 23px;
  max-width: 950px;
  margin-left: 18pc;
  background-color: rgb(219, 192, 246);
  border-radius: 20px;
  box-shadow: rgba(0, 0, 0, 0.17) 0px -23px 25px 0px inset, rgba(0, 0, 0, 0.15) 0px -36px 30px 0px inset, rgba(0, 0, 0, 0.1) 0px -79px 40px 0px inset, rgba(0, 0, 0, 0.06) 0px 2px 1px, rgba(0, 0, 0, 0.09) 0px 4px 2px, rgba(0, 0, 0, 0.09) 0px 8px 4px, rgba(0, 0, 0, 0.09) 0px 16px 8px, rgba(0, 0, 0, 0.09) 0px 32px 16px;
  min-height: 200px;
  max-height: 400pc;
}

.first-container h2 {
  text-align: center;
  font-family: cursive;
  padding-top: 10px;
  background-color: aqua;
border-top-right-radius: 20px;
border-top-left-radius: 20px;}

.input-container {
  width: 600px;
  height: 40px;
  font-size: large;
  border-radius: 7px;
}



.button2 {
  border: 2px solid black;
  height: 30px;
  border-radius: 6px;
  transition: transform 0.1s;
}

.button2:hover {
  background-color: #7fd248;
  transform: translateX(-4px);
  transform: translateY(-4px);
}

.unorderlist {
  max-width: 100pc;
  max-height: 500pc;
  margin-left: 70px;
  max-height: 480px;
  margin-top: 20px;
  margin-right: 10px;
  overflow: auto;
  scrollbar-width: none;  
  -ms-overflow-style: none;  

}

.list {
  border: 2px solid white;
  margin: 10px 0;
  display: flex;
  align-items: center;
  font-size: 20px;
  border-radius: 10px;
  background-color: #e7e198b1;
  min-height: 40px;
  max-width: 750px;
  margin-left: 30px;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
}

.input-wrapper {
  margin-left: 175px;
  position: relative;
  width: 100%;
  max-width: 600px;
}

.input-with-button {
  width: 100%;
  padding: 10px 40px 10px 12px;
  font-size: 16px;
  box-sizing: border-box;
  height: 55px;
  margin-top: 20px;
  border-radius: 9px;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
  border: 2.5px solid black;
}

.inside-button {
  position: absolute;
  right: 8px;
  width: 50px;
  height: 40px;
  margin-top: 27.7px;
  font-size: 30px;
  border: none;
  background-color: #7f9cba;
  color: white;
  cursor: pointer;
  margin-bottom: 10px;
  border-radius: 9px;
  transition: transform 0.4px;
  box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;
}

.inside-button:hover {
  background-color: #7fd248;
  transform: translateY(-3px);
}

.input-with-button {
  flex: 1;
  padding: 10px 86px 10px 51px;
  font-size: 19px;
  box-sizing: border-box;
  background-color: white;
}

.prefix-button {
  left: 3px;
  background-color: white;
  font-size: 20px;
  position: absolute;
  margin-top: 25px;
  right: 8px;
  width: 50px;
  height: 40px;
  font-size: 30px;
  border: none;
  cursor: pointer;
  border-radius: 9px;
   transition: transform 0.3;
}

.prefix:hover {
  background-color: #7fd248;
  transform: translateX(-4px);
  transform: translateY(-4px);

 
}

.clear-all {
  border: 2px solid rgb(17, 17, 17);
  display: flex;
  justify-self: center;
  width: 120px;
  height: 40px;
  font-size: large;
  padding-left: 24px;
  padding-top: 9px;
  margin-bottom: 10px;
  border-radius: 9px;
  background-color: red;
  color: white;
  transition: transform 0.3s;
}

.clear-all:hover {
  background-color: #7fd248;
  transform: translateX(-4px);
  transform: translateY(-4px);
}

.delete-container{
  display: flex ;
  justify-content: space-evenly;
  gap: 190px;
  margin-top: 10px;
}

.delete{
  border: 2px solid rgb(17, 17, 17);
  display: flex;
  justify-self: center;
  width: 200px;
  height: 40px;
  font-size: large;
  margin-right: 100px;
  padding-left: 24px;
  padding-top: 9px;
  margin-bottom: 10px;
  border-radius: 9px;
  background-color: red;
  color: white;
  transition: transform 0.3s;
}

.delete:hover {
  background-color: #7fd248;
  transform: translateX(-4px);
  transform: translateY(-4px);
}

.checkbox-container{
  margin-left: 8px;
  transition: transform 0.3;
  cursor: pointer;

}

.checkbox-container:hover {
  background-color: #7fd248;
  transform: translateY(-2px);
} */

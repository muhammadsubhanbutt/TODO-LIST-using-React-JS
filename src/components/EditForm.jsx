import React, { useState } from "react";

function EditForm({ task, editTask, index }) {
  console.log(task);
  const [value, setValue] = useState(task.text);

  const handleSubmit = (e) => {
    e.preventDefault();
    editTask(value, index);
  };
  return (
    <>
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "10px",
          backgroundColor: "darkgrey",
          marginTop: "10px",
        }}
      >
        <input
          type="text"
          value={value}
          placeholder="Update task..."
          className="input"
          onChange={(e) => setValue(e.target.value)}
          style={{
            width: "70%",
            height: "40px",
            padding: "5px",
            fontSize: "16px",
            outline: "none",
          }}
        />

        <button
          type="submit"
          style={{
            height: "30px",
            padding: "5px",
            width: "70px",
            marginLeft: "10px",
            cursor: "pointer",
            fontSize: "16px",
            border: "none",
            borderRadius: "5px",
            backgroundColor: "yellow",
          }}
        >
          Update
        </button>
      </form>
    </>
  );
}

export default EditForm;

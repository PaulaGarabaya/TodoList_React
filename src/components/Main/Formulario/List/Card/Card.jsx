import React, { useState } from "react";

const Card = ({ data, remove, edit, toggleDone }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleEditChange = (e) => {
    edit({ ...data, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const handleCheckboxChange = () => {
    toggleDone();
  };

  return (
    <div className="card" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
      <input
        type="checkbox"
        checked={data.isDone}
        onChange={handleCheckboxChange}
      />
      <div style={{ flexGrow: 1 }}>
        <h4 style={{ textDecoration: data.isDone ? "line-through" : "none", margin: 0 }}>
          {data.title || "--"}
        </h4>
        <p style={{ textDecoration: data.isDone ? "line-through" : "none", margin: 0 }}>
          {data.description || "--"}
        </p>
      </div>

      <button onClick={remove}>Borrar</button>
      <button onClick={() => setIsEditing(true)}>Editar</button>

      {isEditing && (
        <form onSubmit={handleEditSubmit}>
          <input
            type="text"
            name="title"
            value={data.title}
            onChange={handleEditChange}
          />
          <input
            type="text"
            name="description"
            value={data.description}
            onChange={handleEditChange}
          />
          <button type="submit">Guardar</button>
          <button type="button" onClick={() => setIsEditing(false)}>
            Cancelar
          </button>
        </form>
      )}
    </div>
  );
};

export default Card;


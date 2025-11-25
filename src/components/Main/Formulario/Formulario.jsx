import { useState, useRef, useEffect } from "react";
import './Formulario.css'
import List from "./List/List";
import toDo from "../../../tareas.json";

const Formulario = () => {
  const [items, setItems] = useState([]);
  const [values, setValues] = useState({ title: "", description: "" });
  const [showMessage, setShowMessage] = useState(false);
  const [error, setError] = useState("");

  const timeoutRef = useRef(null);
  const messageTimeoutRef = useRef(null);

  const clearTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const clearMessageTimer = () => {
    if (messageTimeoutRef.current) {
      clearTimeout(messageTimeoutRef.current);
      messageTimeoutRef.current = null;
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });

    clearTimer();
    timeoutRef.current = setTimeout(() => {
      setValues({ title: "", description: "" });
    }, 20000);

    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (values.title.length < 6) {
      setError("El título debe tener al menos 6 caracteres");
      return;
    }

    if (values.title && values.description) {
      setItems([...items, { ...values, isDone: false, _id: Date.now() }]);
      setShowMessage(true);

      clearMessageTimer();
      messageTimeoutRef.current = setTimeout(() => {
        setShowMessage(false);
      }, 5000);
    }

    setValues({ title: "", description: "" });
    clearTimer();
  };

  useEffect(() => {
    return () => {
      clearTimer();
      clearMessageTimer();
    };
  }, []);

  const toggleDone = (i) => {
    const data = [...items];
    data[i].isDone = !data[i].isDone;
    setItems(data);
  };

  const loadData = () => setItems(toDo);
  const removeData = () => setItems([]);
  const removeItem = (i) => setItems(items.filter((_, index) => index !== i));

  // Función para actualizar un item desde Card
  const editItem = (i, updatedItem) => {
    const newItems = [...items];
    newItems[i] = updatedItem;
    setItems(newItems);
  };

  return (
    <div>
      <h1>Formulario</h1>
      <form onSubmit={handleSubmit}>
        <label>Título</label><br />
        <input
          type="text"
          name="title"
          value={values.title}
          onChange={handleChange}
        /><br />

        <label>Descripción</label><br />
        <input
          type="text"
          name="description"
          value={values.description}
          onChange={handleChange}
        /><br />

        {error && <p style={{ color: "red" }}>{error}</p>}

        {values.title && values.description ? (
          <button type="submit">ADD</button>
        ) : (
          "Completa los campos"
        )}
      </form>

      {showMessage && <p style={{ color: "green" }}>Tarea añadida</p>}

      <button className="reset-btn" onClick={loadData}>Reset</button>
      <button className="remove-btn" onClick={removeData}>Borrar</button>


      <List items={items} removeItem={removeItem} editItem={editItem} toggleDone={toggleDone}/>
    </div>
  );
};

export default Formulario;

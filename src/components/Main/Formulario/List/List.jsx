import React from "react";
import Card from "./Card/Card";

const List = ({ items, removeItem, editItem, toggleDone }) => {
  return (
    <div>
      {items.map((item, index) => (
        <Card
          key={item._id}
          data={item}
          remove={() => removeItem(index)}
          edit={(updatedItem) => editItem(index, updatedItem)}
          toggleDone={() => toggleDone(index)}
        />
      ))}
    </div>
  );
};

export default List;

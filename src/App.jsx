import { useState } from "react";
import { Modal } from "./components/Modal";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const [name, setName] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    alert(`Привіт, ${name}!`);

    setName("");
    setIsOpen(false);
  };

  return (
    <div>
      <h1>Lifting State Up</h1>

      <button onClick={() => setIsOpen(true)}>Відкрити модальне вікно</button>

      {isOpen && (
        <Modal
          name={name}
          setName={setName}
          onClose={() => setIsOpen(false)}
          onSubmit={handleSubmit}
        />
      )}
    </div>
  );
}

export default App;

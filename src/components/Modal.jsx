export const Modal = ({ name, setName, onClose, onSubmit }) => {
  return (
    <div>
      <h2>Contact Form</h2>

      <button onClick={onClose}>Закрити</button>

      <form onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Введіть ім'я"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <button type="submit">Відправити</button>
      </form>
    </div>
  );
};

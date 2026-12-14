const resto = ["tercero", "cuarto", "quinto"];

const elem = (
  <div>
    <ul>
      <li>Primero</li>
      <li>{"Segundo"}</li>
      {resto.map((message) => (
        <li>{message}</li>
      ))}
    </ul>
  </div>
);

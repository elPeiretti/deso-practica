// Componente padre
function Padre() {
  const [nombre, setNombre] = useState("María"); // State del padre

  return (
    <>
      <input value={nombre} onChange={e => setNombre(e.target.value)} />
      <Saludo nombre={nombre} /> {/* Prop del hijo */}
    </>
  );
}

// Componente hijo
function Saludo(props) {
  return <h1>Hola, {props.nombre}</h1>; // solo lee
}

function Usuarios() {
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    async function cargarDatos() {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setUsuarios(data);
    }

    cargarDatos();
  }, []); // solo se ejecuta al montar

  return (
    <ul>
      {usuarios.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}

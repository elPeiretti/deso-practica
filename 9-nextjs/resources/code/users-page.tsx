// app/users/page.tsx
type User = { id: number; name: string }

export default async function Page() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  const users: User[] = await res.json()

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name}</li>
      ))}
    </ul>
  )
}

// app/users/loading.tsx
export default function Loading() {
  return <p>Cargando...</p>
}

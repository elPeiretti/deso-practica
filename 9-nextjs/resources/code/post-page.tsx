export default async function Page(params) {
  const { id } = await params

  return <p>Post: {id}</p>
}

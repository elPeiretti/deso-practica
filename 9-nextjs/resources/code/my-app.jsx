function MyButton() {
  return <button>I'm a button</button>;
}

export default function MyApp() {
  return (
    <div>
      <h1>Welcome to my super app!</h1>
      <p>Feel free to press this button below</p>
      <MyButton />
    </div>
  );
}

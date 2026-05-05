function Child({ name, age }) {
  return (
    <>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
    </>
  );
}

function PropsDemo() {
  return (
    <div>
      <h2>Props Example</h2>
      <Child name="Tamanna" age={19} />
    </div>
  );
}

export default PropsDemo;
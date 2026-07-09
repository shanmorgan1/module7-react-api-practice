import TodoList from "./TodoList";

function App() {
  return (
    <main>
      <h1>React API Practice</h1>

      <p>
        This app connects to a practice API, retrieves todo data,
        and displays the results using React.
      </p>

      <TodoList />
    </main>
  );
}

export default App;

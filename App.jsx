import { useState } from "react";
import WelcomeTask from "./components/WelcomeTask";
import ControlledInputTask from "./components/ControlledInputTask";
import RegisterTask from "./components/RegisterTask";
import CounterButton from "./components/CounterButton";
import UserCardTask from "./components/UserCardTask";
import TodoListTask from "./components/TodoListTask";

function App() {
  // Task 4: state lives in the parent
  const [count, setCount] = useState(0);

  const increase = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>SW302 - Lab 9</h1>

      <section>
        <h2>Task 1 — Conditional Rendering</h2>
        <WelcomeTask />
      </section>

      <section>
        <h2>Task 2 — Controlled Input</h2>
        <ControlledInputTask />
      </section>

      <section>
        <h2>Task 3 — Form Handling &amp; Validation</h2>
        <RegisterTask />
      </section>

      <section>
        <h2>Task 4 — Passing Functions (Child → Parent)</h2>
        <p>Count: {count}</p>
        <CounterButton increase={increase} />
      </section>

      <section>
        <h2>Task 5 — Multiple State + Conditional Rendering</h2>
        <UserCardTask />
      </section>

      <section>
        <h2>Task 6 — Rendering Lists using .map()</h2>
        <TodoListTask />
      </section>
    </div>
  );
}

export default App;

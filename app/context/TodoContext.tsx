import React from "react";
import { Todo } from "../types/todoTypes";

type TodoContextType = {
  todo: Todo[];
  setTodo: React.Dispatch<React.SetStateAction<Todo[]>>;
};

const TodoContext = React.createContext<TodoContextType>({
  todo: [],
  setTodo: () => {},
});

export const TodoProvider = ({ children }: { children: React.ReactNode }) => {
  const [todo, setTodo] = React.useState<Todo[]>([]);

  return (
    <TodoContext.Provider value={{ todo, setTodo }}>
      {children}
    </TodoContext.Provider>
  );
};

export default TodoContext;

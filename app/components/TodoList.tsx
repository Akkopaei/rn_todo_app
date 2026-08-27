import { Checkbox } from "expo-checkbox";
import React from "react";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import TodoContext from "../context/TodoContext";

function TodoList() {
  const { todo, setTodo } = React.useContext(TodoContext);
  const [isChecked, setChecked] = React.useState(false);
  const deleteTodo = (id: string) => {
    setTodo((prevTodos) => prevTodos.filter((todoItem) => todoItem.id !== id));
  };
  const togggleTodo = (id: string) => {
    setTodo((prevTodos) =>
      prevTodos.map((todoItem) =>
        todoItem.id === id
          ? {
              ...todoItem,
              completed: !todoItem.completed,
            }
          : todoItem,
      ),
    );
  };
  return (
    <>
      {todo.length === 0 ? (
        <View
          style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
        >
          <Text style={{ fontWeight: "600" }}>Add Todo to see the list</Text>
        </View>
      ) : (
        <FlatList
          data={todo}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.container}>
              <Checkbox
                color="black"
                value={item.completed}
                onValueChange={() => togggleTodo(item.id)}
              />
              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "space-between",
                  alignItems: "center",
                  width: "80%",
                }}
              >
                <Text
                  style={{
                    textDecorationLine: item.completed
                      ? "line-through"
                      : "none",
                  }}
                >
                  {item.text}
                </Text>
                <Pressable
                  style={styles.removeButton}
                  onPress={() => deleteTodo(item.id)}
                >
                  <Text style={styles.removeButtonText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </>
  );
}

export default TodoList;

const styles = StyleSheet.create({
  container: {
    padding: 12,
    backgroundColor: "rgb(255,255,255)",
    borderRadius: 12,
    marginVertical: 5,
    flexDirection: "row",
    gap: 10,
    // justifyContent: "space-between",
    alignItems: "center",
  },
  removeButton: {
    backgroundColor: "red",
    paddingVertical: 2,
    paddingHorizontal: 8,
    borderRadius: 4,
    alignSelf: "flex-start",
  },
  removeButtonText: {
    color: "white",
    textAlign: "center",
  },
});

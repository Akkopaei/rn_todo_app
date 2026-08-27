import { StyleSheet, Text, View } from "react-native";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import { TodoProvider } from "./context/TodoContext";

export default function Index() {
  return (
    <TodoProvider>
      <View style={styles.container}>
        <Text style={styles.heading}>Todo App</Text>

        <View style={styles.listContainer}>
          <TodoList />
        </View>

        <TodoInput />
      </View>
    </TodoProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: "rgba(105,0,155,0.15)",
  },

  heading: {
    fontSize: 24,
    fontWeight: "400",
    padding: 12,
  },

  listContainer: {
    backgroundColor: "rgba(105,0,155,0.05)",
    padding: 12,
    borderRadius: 12,
    flex: 1,
    marginVertical: 22,
  },
});

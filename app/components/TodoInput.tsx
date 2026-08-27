import { useContext, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import TodoContext from "../context/TodoContext";

function TodoInput() {
  const [text, SetText] = useState<string>("");
  const { setTodo } = useContext(TodoContext);

  const handleAddTodo = () => {
    if (text.trim() === "") {
      return alert("Please enter a todo item");
    }
    setTodo((prevTodos) => [
      ...prevTodos,
      { id: Date.now().toString(), text: text.trim(), completed: false },
    ]);
    SetText("");
  };

  return (
    <View style={styles.inputFieldContainer}>
      <TextInput
        style={styles.inputField}
        onChangeText={(text) => SetText(text)}
        value={text}
        placeholder="Write you todo here..."
      />
      <View>
        {/* button */}
        <Pressable style={styles.button} onPress={handleAddTodo}>
          <Text style={styles.buttonText}>Add Todo</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default TodoInput;

const styles = StyleSheet.create({
  inputFieldContainer: {
    flex: 1,
    gap: 12,
  },
  inputField: {
    padding: 12,
    borderRadius: 22,
    backgroundColor: "rgb(255,255,255)",
  },
  button: {
    marginVertical: 15,
    padding: 12,
    borderRadius: 22,
    backgroundColor: "rgb(115,40,155)",
  },
  buttonText: {
    textAlign: "center",
    color: "rgb(255,255,255)",
  },
});

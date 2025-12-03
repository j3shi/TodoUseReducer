import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import InputRow from './components/InputRow';
import TaskRow from './components/TaskRow';
import 'react-native-get-random-values';
import { useTodos } from './hooks/useTodos';
import { useState } from 'react';

let nextId = 0;

export default function App() {
  const [newTask, setNewTask] = useState('');
  const { tasks, addTask, toggleTask, removeTask } = useTodos();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Todo list</Text>
      <InputRow 
      value={newTask} 
      onChange={setNewTask} 
      onAdd={() => {
        if (newTask.trim() === '') return
        addTask(newTask)
        setNewTask('')
      }} />
      <FlatList
      data={tasks}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({item}) => 
        <TaskRow 
      item={item} 
      onToggle={() => toggleTask(item.id)}
      onRemove={() => removeTask(item.id)}
      />}
      style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    fontSize: 40,
    fontWeight: 'bold',
    marginBottom: 20,
    position: 'absolute',
    top: 100,
  },
  list: {
    position: 'absolute',
    top: 250,
  }
});
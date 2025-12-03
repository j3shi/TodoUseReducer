import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'

type Props = {
    item: { id: string; text: string; done: boolean }
    onToggle: () => void
    onRemove: () => void
}

export default function TaskRow({ item, onToggle, onRemove }: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onToggle} style={styles.taskItem}>
          <Text style={item.done ? styles.doneText : undefined}>{item.text}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onRemove} style={styles.taskItem}>
        <Text style={styles.removeText}>[X]</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderColor: 'black',
  },
  doneText: {
    textDecorationLine: 'line-through',
    color: 'gray',
  },
  removeText: {
    color: 'red',
  }
})
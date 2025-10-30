import React from 'react';
import { View, Text, StyleSheet, FlatList, Button } from 'react-native';

// Componente que exibe a lista de tarefas
const ListaDeTarefas = ({ listatarefa, deleteListatarefa }) => {
  return (
    <View style={styles.listContainer}>
      <FlatList
        data={listatarefa}
        renderItem={({ item, index }) => (
          <View style={styles.taskItemContainer}>
            <Text style={styles.taskItem}>{item}</Text>
            <Button
              title="Deletar"
              onPress={() => deleteListatarefa(index)} // Remove a tarefa pelo índice
            />
          </View>
        )}
        keyExtractor={( item, index ) => index.toString()} // Usa índice como chave (idealmente usar ID único)
      />
    </View>
  );
};

const styles = StyleSheet.create({
  listContainer: {
    width: '100%',
    marginTop: 20,
  },
  taskItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f1f1f1',
    padding: 10,
    marginBottom: 5,
    borderBottomWidth: 1,
    borderColor: '#ddd',
  },
  taskItem: {
    fontSize: 18,
    flex: 1,
  },
});

export default ListaDeTarefas;
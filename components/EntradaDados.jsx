import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

// Componente de entrada de dados para digitar nova tarefa
const EntradaDados = ({ tarefa, setTarefa }) => {
  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        placeholder="Digite uma nova tarefa"
        value={tarefa}
        onChangeText={setTarefa} // Atualiza o estado da tarefa
      />
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    width: '100%',
    marginVertical: 10,
  },
  input: {
    width: '100%',
    height: 40,
    paddingLeft: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#ccc',
    fontSize: 16,
    backgroundColor: '#FFF',
  },
});

export default EntradaDados;
import React, { useState } from 'react';
import { View, StyleSheet, Button, Image, Text } from 'react-native';
import EntradaDados from './components/EntradaDados';
import ListaDeTarefas from './components/ListaDeTarefas';

const App = () => {
  // Estado para armazenar a tarefa digitada
  const [tarefa, setTarefa] = useState('');
  // Estado para armazenar a Lista de tarefas
  const [listaTarefa, setListaTarefa] = useState([]);

  // Função para adicionar uma nova tarefa à Lista
  const addTarefa = () => {
    if (tarefa.trim() !== '') {
      setListaTarefa([...listaTarefa, tarefa]);
      setTarefa('');
    }
  };

  // Função para deletar uma tarefa da Lista
  const deleteListaTarefa = (index) => {
    const novaLista = [...listaTarefa];
    novaLista.splice(index, 1);
    setListaTarefa(novaLista);
  };

  return (
    <View style={styles.container}>
      <Image source={require('./assets/tarefas.png')} style={styles.logo} />
      <Text style={styles.titulo}>Agendar tarefas</Text>

      {/* Componente de entrada de dados */}
      <EntradaDados tarefa={tarefa} setTarefa={setTarefa} />

      {/* Botão para adicionar tarefa */}
      <Button title="Adicionar Tarefa" onPress={addTarefa} />

      {/* Componente de Lista de tarefas */}
      <ListaDeTarefas
        listatarefa={listaTarefa}
        deleteListatarefa={deleteListaTarefa}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 50,
    backgroundColor: '#CCC',
  },
  logo: {
    width: '50%',
    height: 60,
    resizeMode: 'contain',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  titulo: {
    fontSize: 24,
    textAlign: 'center',
    fontWeight: '700',
    marginBottom: 25,
  },
});

export default App;
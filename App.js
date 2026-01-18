import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';


export default function App() {

  const [randomNumber] = useState(() => Math.floor(Math.random() * 100) + 1);

  const [number, setNumber] = useState('');
  console.log(randomNumber);
  const [text, setText] = useState('Guess a number between 1-100');

  const guess = () => {
    const guessedNumber = parseInt(number);
    if (randomNumber === guessedNumber) {
      Alert.alert('You guessed the number correctly!');
    }
    else if (randomNumber > guessedNumber) {
      setText('Your guess is too high');
    }
    else {
      setText('Your guess is too low');
    }
  }

  return (
    <View style={styles.container}>
      <Text>{text}</Text>

      <TextInput style={styles.input} inputMode='numeric' value={number} onChange={(e) => setNumber(e)} />
      <Button title="Make guess" onPress={() => guess()} />
      <StatusBar style="auto" />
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
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    margin: 20,
    width: '20%',
  }
});

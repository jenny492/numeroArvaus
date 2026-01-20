import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';


export default function App() {

  const [randomNumber, setRandomNumber] = useState(() => Math.floor(Math.random() * 100) + 1);

  const [number, setNumber] = useState('');
  const [guesses, setGuesses] = useState(1);
  const [text, setText] = useState('Guess a number between 1-100');

  const guess = () => {
    const guessedNumber = parseInt(number);
    setGuesses(guesses + 1);
    if (randomNumber === guessedNumber) {
      Alert.alert('You guessed the number in ' + guesses + ' guesses');
      setText('Guess a number between 1-100');
      setGuesses(0);
      setRandomNumber(Math.floor(Math.random() * 100) + 1);
    }
    else if (randomNumber < guessedNumber) {
      setText('Your guess ' + guessedNumber + ' is too high');
    }
    else if (randomNumber > guessedNumber) {
      setText('Your guess ' + guessedNumber + ' is too low');
    }
    else {
      setText('Please enter a valid number');
    }
    setNumber('');
  }

  return (
    <View style={styles.container}>
      <Text>{text}</Text>

      <TextInput style={styles.input} inputMode='numeric' value={number} onChangeText={setNumber} />
      <Button title="Make guess" onPress={guess} />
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

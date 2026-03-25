import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View ,Button} from 'react-native';
import { useState } from 'react';

export default function App() {

  const [isToggled, setIsToggled]=useState(true);
  const buttonPress = () =>{
    setIsToggled(!isToggled);    
  }
  const displayMessage=isToggled
  ? "Hello it's me i'm back!"
  : "AAAH, YES I WAS CLICKED!";

  return (
    <View style={styles.container}>
      <Text>{displayMessage}</Text>
      <Button title="Click ME!" testID='action-button'  onPress={buttonPress}/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'lightblue',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

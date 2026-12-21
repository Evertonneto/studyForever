import { StatusBar } from 'expo-status-bar';
import { useState } from 'react-native';
import { StyleSheet, Text, View,Button } from 'react-native';


export default function App() {
  const [count, setCount] = useState(0)
  
  return (
    <View style={styles.container}>
      <Text>Count: {count}</Text>
      <StatusBar style="auto" />
      <Button title="Increment" onPress={() => setCount(count + 1)} />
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
});

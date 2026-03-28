import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import  DisableButon  from './DisableButon';
import Buttonne from './Buton'

function disableButon () {
  return(
      <View>
        <Text>Hello boy</Text>
      </View>
  );
}

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Open up App.tsx to start working on your app!</Text>
      <StatusBar style="auto" />
      
        <Text style={styles.textstyle}>Akory aby tsika</Text>
        <DisableButon/>
        <Buttonne/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 2,
    backgroundColor: '#cfe2cc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textstyle: {
    backgroundColor:'#875',
    padding:'auto'
  },
});

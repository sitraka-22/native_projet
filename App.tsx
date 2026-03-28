import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import  DisableButon  from './DisableButon';
import Buttonne from './Buton'
import HomeScreen   from "./src/screens/HomeScreen";
import {NavigationContainer} from '@react-navigation/native'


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
      <HomeScreen/>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#cfe2cc',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textstyle: {
    backgroundColor:'#875',
    padding:'auto'
  },
});

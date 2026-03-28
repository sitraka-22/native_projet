import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text,Button, View } from 'react-native';

export default function DisableButon () {
    return(
        <View style={styles.container}>
        <Text>
        Atsika iaby Malagasy Tsy avahako volo
        
        Aho ihany io
        </Text>
           
        </View>
        
        
    );
}
      const styles = StyleSheet.create({
            container: {
                position: "relative",
                backgroundColor: "#ffff"
            }
        });

    

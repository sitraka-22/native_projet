import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text,Button, View, TouchableOpacity,TextInput } from 'react-native';


export  default function Buttonne () {

    const [saisie, setSaisie] = useState('');

    const [afficheMessage,  setAfficheMessage] = useState('');

    const generique = () => {
        setAfficheMessage(saisie);
    }
    const styles = StyleSheet.create({
        container:{
            flex:1,
            justifyContent:'center',
            padding: 10,
            borderRadius: 5,
            marginBottom: 20

        },
        touchable:{
                borderTopWidth:1,
                borderColor:'#ccc',
                padding: 10,
                borderRadius:5,
                marginBottom: 20

        },
        texte:{

        },
        texteSize:{

        },
        latexte:{

        },
    });

    return(
        <View style={styles.container}>
            <TextInput style={styles.texte}
            placeholder='Name'
            onChangeText={ (texte) => setSaisie(texte)}
            value={saisie}
            />
            
            <TouchableOpacity style={styles.touchable}
            onPress={generique}>
                <Text style={styles.texteSize}>
                    Afficher les listes :
                </Text>
                <Text style={styles.latexte}
                >Listes : {afficheMessage}</Text>

            </TouchableOpacity>
        </View>
    );
    
}
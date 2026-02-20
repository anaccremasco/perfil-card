import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, Image, View } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.quadrado}>
        <Image
        source={require("./assets/eu.png")}
        style={styles.perfil}
        />
      <Text style={styles.nome}>Ana Cremasco</Text>
      <Text style={styles.escrita}>Full Stack Developer</Text>
      <View style={styles.row}>
        <View style={[styles.icon]}>
           <AntDesign name="github" size={24} color="black" />
           </View>
           <View style={[styles.icon,]}>
        <AntDesign name="linkedin" size={24} color="black" />
        </View>
        <View style={[styles.icon, ]}>
        <MaterialIcons name="email" size={24} color="black" />
        </View>
        </View>


      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333447',
    alignItems: 'center',
    justifyContent: 'center',
  },

  quadrado: {
  height:400,
  width: 300,
  backgroundColor: 'white',
  borderRadius: 20,
  alignItems: 'center',
  },

  perfil: {
    height: 120 ,
    width: 120,
    borderRadius: 60,
    marginTop: 10,
  },

  nome: {
    fontSize: 25,
    alignItems: 'center',
    fontWeight: 'bold',
    color: '#252631'
  },

  escrita: {
  fontSize: 15,
  color:'#252631',
  marginBottom: 20
  },

  row: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 20,
  },

  icons: {
    width: 50,
    height: 50,
    justifyContent:"center",
    alignItems: "center"
  }
});

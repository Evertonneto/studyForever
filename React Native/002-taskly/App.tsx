import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TouchableOpacity, Alert } from "react-native";
import { theme } from "./theme";

export default function App() {

  const handleDelete = () =>{
    Alert.alert("Você deseja excluir o item?","Não será possível desfazer essa ação 😥",[
      {text:"Sim", onPress: () => console.log("Excluído"), style:"destructive" },
      {text:"Não", style:'cancel'},

    ])
  }

  return (
    <View style={styles.container}>
      <View style={styles.itemContainer}>
        <Text style={styles.text}>
          Coffee
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={handleDelete}
        >
          <Text style={styles.buttonText}>Excluir</Text>
        </TouchableOpacity>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.whiteColor,
    justifyContent: "center",
  },
  itemContainer:{
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderColor: theme.primaryColor,
    flexDirection:'row',
    justifyContent:'space-between',
    alignItems:'center'
  },
  text: {
    fontSize: 18,
  },
  button:{
    backgroundColor:theme.redColor,
    paddingVertical:8,
    paddingHorizontal:6,
    borderRadius:8,
    // flexShrink: 0
  },
  buttonText:{
    color: theme.whiteColor,
    fontWeight:'bold',
    textTransform:'uppercase',
    letterSpacing:2
  }
});

import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View , Button } from 'react-native';


import Layout from './components/Layout.js';

export default function App() {
  return (

    <View style = {{ flex : 1}} >

      {/* <Text>Hey!!, Baazario Team </Text>         */}
      {/* used to display text */}

      <StatusBar style="auto" /> 
      {/* is used to show the status bar which is on top of screen */}

      {/* <View>
        <Text>Another Text</Text>

        <View>
          <Text>Nested Text using view component</Text>
        </View>

        <View style={{ margin : 12 , borderWidth : 2 , borderColor : "green" , padding : 5 , backgroundColor : "orange" }} >

          <Text style={{ backgroundColor : "pink" , margin: 12 , padding : 5 }} >Styling done using inline style object</Text>

        </View>


        <View style={styles.parentStyle} >
          <Text style = {styles.textStyle} >Styling done using style object</Text>
        </View>

      </View> */}


      {/* <Button title="Click Here for more details.." /> */}



      <Layout/>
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
  parentStyle : {
    borderWidth : 5,
    borderColor : "yellow",
    margin : 15,
    padding : 4,
    backgroundColor : "green",
  },
  textStyle : {
    color : "white",
    fontWeight : "bold"
  }
});

import { View, Text, TextInput, Button, StyleSheet } from "react-native";

const Layout = () => {
  return (

    <View style = {styles.Parentcontainer} >

      <View style = { styles_inputAndButton.container_inputAndButton } >
        <TextInput style={styles_inputAndButton.textComponent} placeholder="Enter the text" placeholderTextColor="blue" />
        <Button title="Add Tasks" />
      </View>

      <View style = {tasksContainerStyling.tasksContainer} >
        <Text>List of Items...</Text>
      </View>

    </View>
  );
};


const styles = StyleSheet.create({

    Parentcontainer : {
        marginTop : 60,
        padding : 30,
        backgroundColor : "yellow",
        flex : 1
    }
});

// styling for container with input conponent and button component
const styles_inputAndButton = StyleSheet.create({

    container_inputAndButton : {
        flexDirection : "row",
        justifyContent : "space-between",
        alignItems : "center",
        backgroundColor : "pink",
        
    },

    textComponent : {
        borderWidth : 1,
        borderColor : "black",
        width : "60%",
        marginRight : "4%",
        borderRadius : 4,
        paddingLeft : "3%",
    }
});


const tasksContainerStyling = StyleSheet.create({

    tasksContainer : {
        backgroundColor : "green",
        flex : 3
    }
});

export default Layout;
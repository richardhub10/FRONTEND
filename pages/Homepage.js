import React from "react";
import { View, Text, Button } from "react-native";
import styles from '../style'; 

export default function Homepage({ navigation }) { 
    return (
        <View style={styles.container}> 
            
            <Text style={styles.headerText}>Welcome to the Home Page</Text> 
            
           <Button
    title="REGISTER NOW" 
    onPress={() => navigation.navigate("Register")}
    color="#4287f5" 
              
            />
            
        </View>
    );
}

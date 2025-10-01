import { useState } from "react";
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from "react-native"; 
import styles from '../style'; 


export default function Registerpage({ navigation }) {
    
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        email: "",
        password: "",
        gender: "",
    });

    const handleChange = (field, value) => {
        setFormData({
            ...formData,
            [field]: value
        });
    }

    const handleReview = () => {
        
        
      
        navigation.navigate("Review", { 
            userData: formData 
        });
    }

    return (
        <View style={styles.container}>
            
            <View style={styles.formCard}> 
                
                <Text style={styles.headerText}>User Registration</Text>
                <Text style={styles.subHeaderText}>Please enter your details below.</Text>
        
                <TextInput
                style={styles.input}
                placeholder="First Name"
                placeholderTextColor="#A9A9A9"
                value={formData.first_name}
                onChangeText={(text) => handleChange("first_name", text)}
                />

                <TextInput
                style={styles.input}
                placeholder="Last Name"
                placeholderTextColor="#A9A9A9"
                value={formData.last_name}
                onChangeText={(text) => handleChange("last_name", text)}
                />

                <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#A9A9A9"
                keyboardType="email-address"
                autoCapitalize="none"
                value={formData.email}
                onChangeText={(text) => handleChange("email", text)}
                />

                <TextInput
                style={styles.input}
                placeholder="Password"
                placeholderTextColor="#A9A9A9"
                value={formData.password}
                secureTextEntry={true}
                onChangeText={(text) => handleChange("password", text)}
                />

                <TextInput
                style={styles.input}
                placeholder="Gender"
                placeholderTextColor="#A9A9A9"
                value={formData.gender}
                onChangeText={(text) => handleChange("gender", text)}
                />

                <TouchableOpacity 
                    style={styles.registerButton} 
                    onPress={handleReview}
                >
                    <Text style={styles.buttonText}>Review & Submit</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}
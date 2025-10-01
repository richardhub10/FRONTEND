import { useState } from "react";
// Import 'TouchableOpacity' for a custom-styled button instead of the default 'Button'
import { View, Text, TouchableOpacity } from "react-native"; 
import styles from '../style';
// Ensure TextInput is imported from 'react-native' for mobile-first approach.
import { TextInput } from "react-native"; 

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

    return (
        // The container style sets the background and centers the content
        <View style={styles.container}>
            
            {/* The formCard style elevates the form with shadow and rounded corners */}
            <View style={styles.formCard}> 
                
                <Text style={styles.headerText}>User Registration</Text>
                <Text style={styles.subHeaderText}>Create your account to get started.</Text>
        
                {/* Each TextInput applies the polished input style */}
                <TextInput
                    style={styles.input} 
                    placeholder="First Name"
                    placeholderTextColor="#95a5a6" // Placeholder color from the stylish palette
                    value={formData.first_name}
                    onChangeText={(text) => handleChange("first_name", text)}
                />

                <TextInput
                    style={styles.input} 
                    placeholder="Last Name"
                    placeholderTextColor="#95a5a6"
                    value={formData.last_name}
                    onChangeText={(text) => handleChange("last_name", text)}
                />

                <TextInput
                    style={styles.input} 
                    placeholder="Email"
                    placeholderTextColor="#95a5a6"
                    value={formData.email}
                    onChangeText={(text) => handleChange("email", text)}
                    keyboardType="email-address"
                />

                <TextInput
                    style={styles.input} 
                    placeholder="Password"
                    placeholderTextColor="#95a5a6"
                    value={formData.password}
                    secureTextEntry={true} // Hides password text
                    onChangeText={(text) => handleChange("password", text)}
                />

                <TextInput
                    style={styles.input} 
                    placeholder="Gender"
                    placeholderTextColor="#95a5a6"
                    value={formData.gender}
                    onChangeText={(text) => handleChange("gender", text)}
                />

                {/* Custom Button using TouchableOpacity for the bold accent style */}
                <TouchableOpacity
                    style={styles.registerButton} 
                    onPress={() => navigation.navigate("Review")}
                    activeOpacity={0.8}
                >
                    <Text style={styles.buttonText}>REVIEW AND SUBMIT</Text>
                </TouchableOpacity>

            </View>
        </View>
    )
}
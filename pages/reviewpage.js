import React, { useState } from 'react';
import { View, Text, Button, StyleSheet, Alert, ActivityIndicator } from "react-native";
import axios from 'axios'; 


const API_URL = "http://127.0.0.1:8000/registration/api/register/";

const reviewStyles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f8f8f8',
        alignItems: 'center',
    },
    header: {
        fontSize: 28,
        fontWeight: '700',
        color: '#333',
        marginBottom: 30,
        marginTop: 20,
    },
    card: {
        width: '90%',
        maxWidth: 500,
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
        marginBottom: 30,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#555',
    },
    value: {
        fontSize: 16,
        color: '#333',
        maxWidth: '60%',
        textAlign: 'right',
    },
    buttonContainer: {
        width: '90%',
        maxWidth: 500,
        marginTop: 10,
    },
    loadingOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(255, 255, 255, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 10,
    }
});


export default function Reviewpage({ route, navigation }) {
    
    // Check if route.params and userData exist before destructuring
    const userData = route.params?.userData || {}; 
    const [isLoading, setIsLoading] = useState(false); 

    /* * REMOVED: This block of code was misplaced and contained syntax errors.
     * * const response = await axios.post("http://127.0.0.1:8000/Registration/api/register/", formData);
     * Alert.alert("Success", "Registration completed successfully!");
     * navigation.getBack();
     * }catch (error){ 
     * Alert.alert("Error", JSON.stringify(error.response?.data || "Something went wrong"));
     * }
     * }
     *
     */

    const InfoItem = ({ label, value }) => (
        <View style={reviewStyles.infoRow}>
            <Text style={reviewStyles.label}>{label}</Text>
            <Text style={reviewStyles.value}>{value}</Text>
        </View>
    );


    const handleSubmit = async () => {
        setIsLoading(true);

        try {
            // Post the userData to the defined API_URL
            const response = await axios.post(API_URL, userData);

            // Check for success status codes
            if (response.status === 201 || response.status === 200) {
                Alert.alert("Success! 🎉", "Your registration has been submitted and saved to the database.");
                // Optionally navigate somewhere else upon success, e.g., a confirmation screen
                // navigation.navigate('ConfirmationScreen'); 
                
            } else {
                Alert.alert("Submission Error", `Received unexpected status code: ${response.status}`);
            }
        } catch (error) {
            console.error("API Submission Error:", error.response ? error.response.data : error.message);
            
            const errorMessage = error.response && error.response.data
                ? `Server rejected the data. Details: ${JSON.stringify(error.response.data)}`
                : "Could not connect to the server. Is your Django server running at " + API_URL + "?";

            Alert.alert("Submission Failed 😔", errorMessage);

        } finally {
            setIsLoading(false); 
        }
    };


    return(
        <View style={reviewStyles.container}> 
            <Text style={reviewStyles.header}>Review Your Information</Text>
            
            <View style={reviewStyles.card}>
                <InfoItem label="First Name" value={userData.first_name || 'N/A'} />
                <InfoItem label="Last Name" value={userData.last_name || 'N/A'} />
                <InfoItem label="Email" value={userData.email || 'N/A'} />
                <InfoItem label="Gender" value={userData.gender || 'N/A'} />
                
                {/* Always mask the password for security review */}
                <View style={[reviewStyles.infoRow, {borderBottomWidth: 0}]}> 
                    <Text style={reviewStyles.label}>Password</Text>
                    <Text style={reviewStyles.value}>********</Text>
                </View>

            </View>

            <View style={reviewStyles.buttonContainer}>
                
                <Button 
                    title="⬅️ Go Back and Edit" 
                    onPress={() => navigation.goBack()} 
                    color="#007AFF" 
                    disabled={isLoading} 
                />

                <View style={{ marginTop: 15 }}>
                    <Button 
                        title="✅ Confirm and Submit" 
                        onPress={handleSubmit} 
                        color="#4CDA64" 
                        disabled={isLoading} 
                    />
                </View>
            </View>

            {/* Loading Overlay conditional rendering */}
            {isLoading && (
                <View style={reviewStyles.loadingOverlay}>
                    <ActivityIndicator size="large" color="#007AFF" /> 
                    <Text style={{ marginTop: 10, fontSize: 16, fontWeight: '500' }}>Submitting data...</Text>
                </View>
            )}
        </View>
    )
}
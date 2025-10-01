import { StyleSheet, Dimensions } from 'react-native';

const screenWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
    

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f7f2f7', 
        padding: 20,
    },

    formCard: {
   
        width: screenWidth * 0.9,
        maxWidth: 450,
        backgroundColor: '#ffffff', 
        borderRadius: 20, 
        padding: 35, 
        

        elevation: 20, 
        
        
        shadowColor: 'rgba(129, 94, 253, 0.4)', 
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 10,

        shadowColor: '#4a4e69', 
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        
        borderWidth: 1, 
        borderColor: '#f0e0f0', 
    },
    


    headerText: {
        fontSize: 38,
        fontWeight: '900',
        color: '#2c2a37', 
        marginBottom: 10, 
        textAlign: 'center',
    },

    subHeaderText: {
        fontSize: 16,
        color: '#9a8c98',
        marginBottom: 35, 
        textAlign: 'center',
        lineHeight: 24,
    },



    input: {
        width: '100%',
        height: 55,
        borderColor: '#fcf4f4ff', 
        borderWidth: 2, 
        borderRadius: 12,
        paddingHorizontal: 15,
        marginBottom: 15, 
        fontSize: 16,
        color: '#000000ff',
        backgroundColor: '#ffffff',
        shadowColor: '#ffffffff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
    },


    
    registerButton: {
        backgroundColor: '#0066dbff', 
        paddingVertical: 16,
        paddingHorizontal: 30,
        borderRadius: 15,
        marginTop: 30,
        width: '100%',
        elevation: 8,
        shadowColor: '#1f1bffff',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.6, 
        shadowRadius: 6,
    },
    
    buttonText: {
        color: '#ffffff', 
        fontSize: 20,
        fontWeight: '800',
        textAlign: 'center',
        letterSpacing: 1.5,
        textTransform: 'uppercase',
    },
});

export default styles;







// Define custom styles for the Review Page
const reviewStyles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f8f8f8', // Light background for the whole screen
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
        maxWidth: 500, // Limit width on large screens
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3, // For Android shadow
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
        maxWidth: '60%', // Prevent long values from pushing label too far
        textAlign: 'right',
    },
    buttonContainer: {
        width: '90%',
        maxWidth: 500,
        marginTop: 10,
    }
});
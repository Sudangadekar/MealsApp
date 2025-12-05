import { View, Text, StyleSheet } from "react-native";


function Subtitle({ children }) {
    return (
        <View style={styles.subtitleContainer}>
            <Text style={styles.subtitle}>{children}</Text>
        </View>
    )
}

export default Subtitle;

const styles = StyleSheet.create({
    subtitle: {
        fontSize: 18,
        fontWeight: 'bold',
        margin: 4,
        textAlign: 'center',
        color: '#e2b497',
        padding: 4,
        borderBottomColor: 'white',
    },
    subtitleContainer: {
        borderBottomColor: '#e2b497',
        borderBottomWidth: 2,
        padding: 6,
        marginHorizontal: 12,
        marginVertical: 4,
    },
});

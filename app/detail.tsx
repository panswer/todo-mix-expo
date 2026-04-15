import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function DetailsScreen() {
    const { id, text } = useLocalSearchParams();

    return <View style={styles.container}>
        <Text style={styles.header}>Detalles de la tarea</Text>
        <Text>ID: {id}</Text>
        <Text style={styles.text}>Título: {text}</Text>
    </View>
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: 'center' },
    header: { fontSize: 20, fontWeight: 'bold' },
    text: { fontSize: 18, marginTop: 10, color: '#333' }
});
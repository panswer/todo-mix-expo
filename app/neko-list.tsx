import { NekoItem, useNeko } from "@/hooks/use-nekos";
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, View } from "react-native";

export const getId = (item: NekoItem): string => item.url.split('/').pop() ?? '';

export default function nekoListScreen() {
    const { data, isPending, error, refetch, isRefetching } = useNeko();

    if (isPending) return <ActivityIndicator size="large" color="#0000ff" />

    if (error) return <Text>Error: {error.message}</Text>

    return <View style={styles.container}>
        <Text style={styles.title}>Neko List</Text>
        <FlatList
            data={data.results}
            keyExtractor={getId}
            renderItem={({ item }) => <View style={styles.nekoItem}>
                <Text>{item.artist_name}: {item.artist_href}</Text>
            </View>}

            // CONFIGURACIÓN DE REFRESH
            refreshing={isRefetching}
            onRefresh={refetch}

            // OPCIONAL: Personalizacion avanzada (colores)
            refreshControl={
                <RefreshControl
                    refreshing={isRefetching}
                    onRefresh={refetch}
                    colors={['#007aff']} // android
                    tintColor={'#007aff'} // iOS
                />
            }
        />
    </View>
};

const styles = StyleSheet.create({
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    container: {
        padding: 20,
    },
    nekoItem: {
        padding: 10,
    }
});
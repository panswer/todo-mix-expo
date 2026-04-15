import { useCallback, useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

import { TaskInterface, useTaskStore } from "@/hooks/use-task";
import { useRouter } from "expo-router";

export default function ToDoApp() {
    const [task, setTask] = useState('');
    const { addTodo, deleteTaskById, taskList } = useTaskStore();
    const router = useRouter();

    const handleAddTask = useCallback(() => {
        const text = task.trim();

        if (text) {
            addTodo(text);
            setTask('');
        }
    }, [task]);

    const handlePress = (item: TaskInterface) => {
        router.push({
            pathname: '/detail',
            params: {
                id: item.id,
                text: item.text,
            },
        });
    }

    return <View style={styles.container}>
        <Text style={styles.title}>My to-do List</Text>

        <Button title="Neko list" onPress={() => router.push('/neko-list')} />

        <View style={styles.inputContainer}>
            <TextInput
                placeholder="Nueva tarea..."
                style={styles.input}
                value={task}
                onChangeText={setTask}
            />
            <TouchableOpacity style={styles.button} onPress={() => {
                handleAddTask();
            }}>
                <Text style={styles.buttonText}>Agregar</Text>
            </TouchableOpacity>
        </View>

        {
            useTaskStore.persist.hasHydrated() ?
                <FlatList
                    data={taskList}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => <View style={styles.item}>
                        <TouchableOpacity style={styles.taskDetail} onPress={() => handlePress(item)}>
                            <Text style={styles.taskText}>{item.text}</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.button2} onPress={() => deleteTaskById(item.id)}>
                            <Text style={styles.buttonText}>x</Text>
                        </TouchableOpacity>
                    </View>}
                /> :
                <Text>Cargando!</Text>
        }
    </View>
}

const styles = StyleSheet.create({
    container: { flex: 1, paddingTop: 60, paddingHorizontal: 20, backgroundColor: '#f5f5f5' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
    inputContainer: { flexDirection: 'row', marginBottom: 20 },
    input: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, backgroundColor: '#fff' },
    button: { backgroundColor: '#007aff', padding: 10, marginLeft: 10, borderRadius: 5, justifyContent: 'center' },
    button2: { backgroundColor: '#ff007a', padding: 10, marginLeft: 10, borderRadius: 5, justifyContent: 'center' },
    buttonText: { color: '#fff', fontWeight: 'bold' },
    item: {
        backgroundColor: '#fff',
        padding: 15,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        // iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        // Android
        elevation: 3,
    },
    taskText: { flex: 1 },
    taskDetail: { flex: 1, justifyContent: 'center' }
});
import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface Todo {
    id: string;
    text: string;
    completed: boolean;
}

interface TodoState {
    items: Todo[];
    addTask: (text: string) => void;
    removeTask: (id: string) => void;
}

export const useTodoStore = create<TodoState>()(
    persist(
        (set) => ({
            addTask: (text: string) => set(state => ({
                items: state.items.concat({
                    completed: false,
                    id: Date.now().toString(),
                    text
                })
            })),
            items: [],
            removeTask: (id: string) => set(state => ({
                items: state.items.filter(item => item.id !== id)
            }))
        }),
        {
            name: 'todo-storage',
            storage: createJSONStorage(() => AsyncStorage)
        }
    )
)
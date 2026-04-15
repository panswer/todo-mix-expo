import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export interface TaskInterface {
    id: string;
    text: string;
    completed: boolean;
}

type TaskStore = {
    taskList: TaskInterface[];
    addTodo: (task: string) => void;
    deleteTaskById: (id: string) => void;
}

export const useTaskStore = create<TaskStore>()(
    persist<TaskStore>(
        (set) => ({
            taskList: [],
            addTodo: (newTask) => set((state) => ({
                taskList: [
                    ...state.taskList,
                    {
                        id: Date.now().toString(),
                        text: newTask,
                        completed: false,
                    }
                ]
            })),
            // loadTasks: (tasks: TaskItem[]) => set(() => ({ taskList: tasks })),
            deleteTaskById: (id) => set((state) => ({
                taskList: state.taskList.filter(task => task.id != id)
            })),
        }),
        {
            name: 'todo-storage',
            storage: createJSONStorage(() => AsyncStorage)
        }
    )
);

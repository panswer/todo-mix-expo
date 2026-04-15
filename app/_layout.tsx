import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import 'react-native-reanimated';

const queryClient = new QueryClient();

export default function RootLayout(params: any) {
  // return <Stack screenOptions={{ headerShown: false }} />; // no mostrar navegación
  return <QueryClientProvider client={queryClient}>
    <Stack>
      <Stack.Screen name='index' options={{ title: 'Mis tareas' }} />
      <Stack.Screen name='detail' options={{ title: 'Detalles de tarea', headerBackTitle: 'center' }} />
    </Stack>
  </QueryClientProvider>
}

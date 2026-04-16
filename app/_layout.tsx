import '../global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Stack } from 'expo-router';
import { PostProvider } from './context/PostContext';

export default function Layout() {
  return (
    <SafeAreaProvider>
      <PostProvider>
      <Stack>
        <Stack.Screen name='(tabs)' options={{headerShown:false}}/>
        <Stack.Screen name='FeedScreen'/>
        <Stack.Screen name='CreatePostScreen'/>
        <Stack.Screen name='ExploreScreen'/>
        <Stack.Screen name='ProfileScreen'/>
      </Stack>
        </PostProvider>

    </SafeAreaProvider>
  );
}

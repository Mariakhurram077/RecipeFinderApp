/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import SplashScreen from './screens/SplashScreen';
import CategoriesScreen from './screens/CategoriesScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react';
import { RootStackParamList } from './services/types/navigationTypes';
import MealsScreen from './screens/MealsScreen';
import RecipeScreen from './screens/RecipeScreen';
import SearchScreen from './screens/SearchScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
function App():React.JSX.Element {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <NavigationContainer>
        <Stack.Navigator initialRouteName='Splash' screenOptions={{headerShown:false, animation:"slide_from_right"}}> 
          <Stack.Screen name='Splash' component={SplashScreen}/>
          <Stack.Screen name='Categories' component={CategoriesScreen}/>
          <Stack.Screen name='Meals' component={MealsScreen}/>
          <Stack.Screen name='Recipes' component={RecipeScreen}/>
          <Stack.Screen name='Search' component={SearchScreen}/>
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;

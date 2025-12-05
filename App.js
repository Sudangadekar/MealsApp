import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import CategoriesScreen from './screens/CategoriesScreen';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MealsOverviewScreen from './screens/MealsOverviewScreen';
import MealDetailScreen from './screens/MealDetailScreen';
import { createDrawerNavigator } from '@react-navigation/drawer';
import FavoriteScreen from './screens/FavoriteScreen';
import { Ionicons } from '@expo/vector-icons';
import { Provider } from 'react-redux';
import store from './store/redux/store';


const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator screenOptions={{
      headerStyle: { backgroundColor: '#351401', },
      headerTintColor: 'white',
      sceneContainerStyle: { backgroundColor: '#3f2f25' }
    }}>
      <Drawer.Screen name="Categories" component={CategoriesScreen} options={
        {
          drawerIcon: () => <Ionicons name="list"></Ionicons>
        }
      } />
      <Drawer.Screen name="Favourite" component={FavoriteScreen} options={
        {
          drawerIcon: () => <Ionicons name='star'></Ionicons>
        }
      } />
    </Drawer.Navigator>
  )
}

export default function App() {
  return (
    <>
      <StatusBar style='light' />
      <Provider store={store}>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{
            headerStyle: { backgroundColor: '#351401', },
            headerTintColor: 'white',
            contentStyle: { backgroundColor: '#3f2f25' }
          }}>
            <Stack.Screen name=" Meal Categories" component={DrawerNavigator} options={{
              headerShown: false
            }} />
            <Stack.Screen name="Meal Overview" component={MealsOverviewScreen} />
            <Stack.Screen name='Meal Details' component={MealDetailScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      </Provider>
    </>

  );
}

const styles = StyleSheet.create({});

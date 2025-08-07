import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import PantallaInicio from './src/Screens/PantallaInicio';
import PantallaFormulario from './src/Screens/PantallaFormulario';


const Stack = createNativeStackNavigator();

const App =() => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Inicio">
        <Stack.Screen name="Inicio" component={PantallaInicio} />
        <Stack.Screen name="Formulario" component={PantallaFormulario} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
export default App;
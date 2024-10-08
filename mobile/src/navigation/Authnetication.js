import React from 'react'
import Login from '../screens/authentication/Login.js'
import { createNativeStackNavigator } from '@react-navigation/native-stack';


function Authnetication() {
    const Stack = createNativeStackNavigator();
    return (
            <Stack.Navigator screenOptions={{
                headerShown: false
            }}>
                <Stack.Screen name="Login" component={Login} />
            </Stack.Navigator>
    )
}

export default Authnetication
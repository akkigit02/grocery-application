import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const GlobalError = ({ error, resetError }) => {
    return (
        <View>
            <Text>GlobalError</Text>
            <button onClick={resetError}>Home Page</button>
        </View>
    )
}

export default GlobalError
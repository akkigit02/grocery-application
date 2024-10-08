import { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Authnetication from './Authnetication';
import GlobalLoader from '../components/common-components/GlobalLoader.js';
import { createNativeStackNavigator } from '@react-navigation/native-stack';


export default Index = () => {
    const [isLoading, setIsLoading] = useState(false)
    useEffect(() => {

    }, [])
    return (
        <>
            {isLoading ? <GlobalLoader isLoading={isLoading} /> :
                <NavigationContainer>
                    <Authnetication/>
                </NavigationContainer>
            }
        </>
    );

}


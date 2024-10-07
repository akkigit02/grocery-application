import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LO_BOTTOM_ROUTES } from '../service/AccessRight.service';
import Dashboard from '../screens/loanOfficer/Dashboard';
import Contacts from '../screens/loanOfficer/Contacts';
import Messages from '../screens/loanOfficer/Message';
import DialPad from '../screens/loanOfficer/DialPad';
import { getUserType } from '../service/Authentication.service';
import BorrowerProfile from '../screens/loanOfficer/BorrowerProfile';
import PartnerProfile from '../screens/loanOfficer/PartnerProfile';
import RecentCall from '../screens/loanOfficer/RecentCall';
import MessageList from '../screens/loanOfficer/MessageList';
import TabBarIcon from '../components/common-components/TabBarIcon';
import Task from '../screens/loanOfficer/Task';
import { useTheme } from '../assest/theme/ThemeProvider';
import { useFirebase } from '../hooks/Firebase';
import Calculator from '../screens/loanOfficer/Calculator';
import CalendarTab from '../screens/loanOfficer/Calendar';
import FloatingIcon from '../components/common-components/FloatingIcon';
import Dialing from '../components/common-components/dialing/Index'
import { useSelector } from 'react-redux';
import { styles } from '../assest/css/style';

const LO_MODULES = {
    DASHBOARD: Dashboard,
    CONTACTS_LIST: Contacts,
    MESSAGE_LIST: Messages,
    RECENT_CALL: RecentCall,
    DIALPAD_SCREEN: DialPad,
    BORROWER_PROFILE: BorrowerProfile,
    PARTNER_PROFILE: PartnerProfile,
    CHAT_LIST: MessageList,
    TASK: Task,
    CALCULATOR: Calculator,
    CALENDAR: CalendarTab
};

const NestedLoRoutes = ({ routes }) => {
    const Stack = createNativeStackNavigator();
    const { theme } = useTheme()

    return (
        <Stack.Navigator screenOptions={{
            headerShown: false,
            contentStyle:{...theme.bgColor}
        }}>
            {routes.map((ele, index) => {
                return <Stack.Screen name={ele.path} component={LO_MODULES[ele.id]} key={index} />
            })}
        </Stack.Navigator>
    )
}
const getLoBottomNavigator = () => {
    const Tab = createBottomTabNavigator();
    const { theme } = useTheme()
    const routeName = useSelector(({ routeName }) => routeName)
    const renderTabScreen = (ele, index) => {
        const tabProps = {
            name: ele.path,
            key: index,
            options: {
                tabBarStyle: {
                    display: ['DASHBOARD', 'CALCULATOR'].includes(ele.path) || routeName==='CHAT_LIST' ? 'none' : 'flex',
                    ...theme.bgColor1,
                },
                tabBarIcon: ({ focused }) => <TabBarIcon isFocuse={focused} tabName={ele.path} tabsize={24} variant={focused ? "Bold" : 'Linear'} tabColor={"#479FEA"} />
            },
        };
        if (['CALCULATOR', 'CALENDAR', 'TASK'].includes(ele.path)) {
            tabProps.options['tabBarIconStyle'] = {
                display: "none"
            }
            tabProps.options['tabBarButton'] = (ele) => null;
        }
        if (ele.routes) {
            tabProps.children = () => <NestedLoRoutes routes={ele.routes} />;
        }
        else {
            tabProps.component = LO_MODULES[ele.id];
        }

        return <Tab.Screen  
        
        {...tabProps} />;
    };

    return (
        <>
            <Tab.Navigator

                initialRouteName='DASHBOARD'
                screenOptions={{
                    headerShown: false,
                    unmountOnBlur: true,
                    tabBarShowLabel: false,
                    lazy: true,
                    tabBarHideOnKeyboard:true
                }}
                detachInactiveScreens={true}
                sceneContainerStyle={[theme.bgColor]}
            >
                {LO_BOTTOM_ROUTES.map(renderTabScreen)}
            </Tab.Navigator>
        </>
    );
};



function Protected() {
    const userType = getUserType()
    useFirebase()
    return (
        <>
            {['LO', 'LOA'].includes(userType) && <>
                {getLoBottomNavigator()}
                {/* <FloatingIcon /> */}
                <Dialing />
            </>}
            {['BR'].includes(userType) && <>
                <Calculator />
            </>}
        </>
    )
}

export default Protected    
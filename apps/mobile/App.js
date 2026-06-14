import { StatusBar } from 'expo-status-bar'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Text } from 'react-native'

import DashboardScreen from './src/screens/DashboardScreen'
import BillingScreen from './src/screens/BillingScreen'
import InventoryScreen from './src/screens/InventoryScreen'
import CustomersScreen from './src/screens/CustomersScreen'
import InvoicesScreen from './src/screens/InvoicesScreen'

const Tab = createBottomTabNavigator()

const tabIcons = {
  Dashboard: '📊',
  'New Invoice': '📄',
  Inventory: '📦',
  Contacts: '👥',
  Invoices: '🧾',
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#1E293B',
            borderTopColor: '#334155',
            borderTopWidth: 1,
            paddingBottom: 4,
            paddingTop: 4,
            height: 56,
          },
          tabBarActiveTintColor: '#6366F1',
          tabBarInactiveTintColor: '#64748B',
          tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
          tabBarIcon: ({ color, size }) => (
            <Text style={{ fontSize: size, color }}>{tabIcons[route.name] || '📋'}</Text>
          ),
        })}
      >
        <Tab.Screen name="Dashboard" component={DashboardScreen} />
        <Tab.Screen name="New Invoice" component={BillingScreen} />
        <Tab.Screen name="Inventory" component={InventoryScreen} />
        <Tab.Screen name="Contacts" component={CustomersScreen} />
        <Tab.Screen name="Invoices" component={InvoicesScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  )
}

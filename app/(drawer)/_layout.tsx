import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Drawer } from 'expo-router/drawer';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';

export default function DrawerLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer
        screenOptions={{
          drawerActiveTintColor: Colors.tint,
          drawerInactiveTintColor: Colors.icon,
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: Colors.text,
          drawerStyle: { borderTopRightRadius: 0, borderBottomRightRadius: 0 },
          drawerItemStyle: { borderRadius: 0 },
          drawerLabelStyle: { textAlign: 'center' },
        }}
      >
        <Drawer.Screen
          name="home"
          options={{
            title: 'Stack Navigation',
            drawerLabel: 'Stack Navigation',
            drawerIcon: ({ color, size }) => (
              <IconSymbol name="house.fill" size={size} color={color} />
            ),
          }}
        />
        <Drawer.Screen
          name="settings"
          options={{
            title: 'Settings',
            drawerLabel: 'Settings',
            drawerIcon: ({ color, size }) => (
              <IconSymbol name="gearshape.fill" size={size} color={color} />
            ),
          }}
        />
      </Drawer>
    </GestureHandlerRootView>
  );
}

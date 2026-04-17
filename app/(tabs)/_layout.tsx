import { Tabs } from 'expo-router';
import React from 'react';

import { BottomTabBar } from '@/components/BottomTabBar';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Active Campaigns',
        }}
      />
      <Tabs.Screen
        name="your-campaigns"
        options={{
          title: 'Your Campaigns',
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          href: null,
        }}
      />
    </Tabs>
  );
}

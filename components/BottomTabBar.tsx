import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppColors } from '@/constants/colors';

export function BottomTabBar({ state, navigation }: BottomTabBarProps) {
  const visibleRoutes = state.routes.filter(
    (route) => route.name === 'index' || route.name === 'your-campaigns'
  );

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {visibleRoutes.map((route) => {
          const routeIndex = state.routes.findIndex((item) => item.key === route.key);
          const isFocused = state.index === routeIndex;

          return (
            <Pressable
              key={route.key}
              onPress={() => navigation.navigate(route.name)}
              style={({ pressed }) => [styles.dot, isFocused && styles.activeDot, pressed && styles.pressed]}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.background,
    borderTopColor: AppColors.border,
    borderTopWidth: 1,
    paddingBottom: 16,
    paddingTop: 16,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  dot: {
    borderColor: AppColors.textMeta,
    borderRadius: 999,
    borderWidth: 1,
    height: 18,
    width: 18,
  },
  activeDot: {
    backgroundColor: AppColors.primary,
    borderColor: AppColors.primary,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.95 }],
  },
});

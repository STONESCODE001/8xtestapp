import { Pressable, StyleSheet, Text } from 'react-native';

import { AppColors } from '@/constants/colors';

type PrimaryButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
};

export function PrimaryButton({ label, onPress, disabled }: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}>
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    backgroundColor: AppColors.primary,
    borderRadius: 20,
    minHeight: 52,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  pressed: {
    borderRadius: 22,
    opacity: 0.88,
    transform: [{ scale: 0.97 }],
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    color: AppColors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
});

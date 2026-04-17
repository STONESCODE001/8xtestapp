import { StyleSheet, Text, View } from 'react-native';

import { ModalWrapper } from '@/components/ModalWrapper';
import { PrimaryButton } from '@/components/PrimaryButton';
import { AppColors } from '@/constants/colors';

type SuccessModalProps = {
  visible: boolean;
  onClose: () => void;
};

export function SuccessModal({ visible, onClose }: SuccessModalProps) {
  return (
    <ModalWrapper visible={visible} onClose={onClose}>
      <View style={styles.iconCircle}>
        <Text style={styles.icon}>✓</Text>
      </View>
      <Text style={styles.title}>Video Submitted</Text>
      <Text style={styles.subtitle}>Your video is pending approval</Text>
      <PrimaryButton label="Go To Your Campaigns" onPress={onClose} />
    </ModalWrapper>
  );
}

const styles = StyleSheet.create({
  iconCircle: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: AppColors.statusApproved,
    borderRadius: 48,
    height: 96,
    justifyContent: 'center',
    width: 96,
  },
  icon: {
    color: '#101010',
    fontSize: 40,
    fontWeight: '800',
  },
  title: {
    color: AppColors.textPrimary,
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    color: AppColors.textSecondary,
    fontSize: 14,
    textAlign: 'center',
  },
});

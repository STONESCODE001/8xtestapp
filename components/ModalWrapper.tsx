import { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';

import { AppColors } from '@/constants/colors';

type ModalWrapperProps = {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  animationType?: 'none' | 'slide' | 'fade';
  fullScreen?: boolean;
  dismissOnBackdropPress?: boolean;
};

export function ModalWrapper({
  visible,
  onClose,
  children,
  animationType = 'fade',
  fullScreen = false,
  dismissOnBackdropPress = true,
}: ModalWrapperProps) {
  return (
    <Modal transparent animationType={animationType} visible={visible} onRequestClose={onClose}>
      <View style={[styles.backdrop, fullScreen && styles.fullScreenBackdrop]}>
        {dismissOnBackdropPress ? <Pressable style={StyleSheet.absoluteFill} onPress={onClose} /> : null}
        <View style={[styles.modal, fullScreen && styles.fullScreenModal]}>{children}</View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    backgroundColor: 'rgba(11, 11, 12, 0.78)',
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  fullScreenBackdrop: {
    backgroundColor: AppColors.background,
    padding: 0,
  },
  modal: {
    backgroundColor: AppColors.surface,
    borderColor: AppColors.border,
    borderRadius: 24,
    borderWidth: 1,
    gap: 16,
    padding: 24,
  },
  fullScreenModal: {
    borderRadius: 0,
    borderWidth: 0,
    flex: 1,
    gap: 0,
    padding: 0,
  },
});

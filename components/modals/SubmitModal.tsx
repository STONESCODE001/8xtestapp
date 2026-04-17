import { StyleSheet, Text, TextInput } from 'react-native';
import { useState } from 'react';

import { ModalWrapper } from '@/components/ModalWrapper';
import { PrimaryButton } from '@/components/PrimaryButton';
import { AppColors } from '@/constants/colors';

type SubmitModalProps = {
  visible: boolean;
  campaignName: string;
  onClose: () => void;
  onSubmit: (url: string) => void;
};

export function SubmitModal({ visible, campaignName, onClose, onSubmit }: SubmitModalProps) {
  const [videoUrl, setVideoUrl] = useState('');

  const handleSubmit = () => {
    onSubmit(videoUrl.trim());
    setVideoUrl('');
  };

  const handleClose = () => {
    setVideoUrl('');
    onClose();
  };

  return (
    <ModalWrapper visible={visible} onClose={handleClose}>
      <Text style={styles.title}>Submit Your Video</Text>
      <Text style={styles.meta}>{campaignName}</Text>
      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        onChangeText={setVideoUrl}
        placeholder="Paste video URL"
        placeholderTextColor={AppColors.textMeta}
        style={styles.input}
        value={videoUrl}
      />
      <PrimaryButton label="Submit" onPress={handleSubmit} disabled={videoUrl.trim().length === 0} />
    </ModalWrapper>
  );
}

const styles = StyleSheet.create({
  title: {
    color: AppColors.textPrimary,
    fontSize: 24,
    fontWeight: '700',
  },
  meta: {
    color: AppColors.textSecondary,
    fontSize: 14,
    marginBottom: 8,
  },
  input: {
    backgroundColor: AppColors.surface,
    borderColor: AppColors.border,
    borderRadius: 16,
    borderWidth: 1,
    color: AppColors.textPrimary,
    fontSize: 16,
    minHeight: 52,
    paddingHorizontal: 16,
  },
});

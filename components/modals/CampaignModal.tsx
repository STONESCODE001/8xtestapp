import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ModalWrapper } from '@/components/ModalWrapper';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { AppColors } from '@/constants/colors';
import { Campaign } from '@/types/campaign';

type CampaignModalProps = {
  campaign: Campaign | null;
  visible: boolean;
  onClose: () => void;
  onSubmitPress: () => void;
};

export function CampaignModal({ campaign, visible, onClose, onSubmitPress }: CampaignModalProps) {
  if (!campaign) {
    return null;
  }

  return (
    <ModalWrapper
      visible={visible}
      onClose={onClose}
      fullScreen
      animationType="slide"
      dismissOnBackdropPress={false}>
      <View style={styles.container}>
        <View style={styles.topBar}>
          <Pressable onPress={onClose} style={({ pressed }) => [styles.closeButton, pressed && styles.closePressed]}>
            <Text style={styles.closeIcon}>X</Text>
          </Pressable>
        </View>

        <View style={styles.headerRow}>
          <Text style={styles.brand}>{campaign.brand}</Text>
          <Text style={styles.days}>{campaign.daysLeft} Days Left</Text>
        </View>

        <Text style={styles.description}>{campaign.description}</Text>

        <Text style={styles.sectionLabel}>Example videos</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.examplesRow}>
          {campaign.examples.map((example) => (
            <View key={example} style={styles.exampleCard}>
              <Text style={styles.exampleText}>{example}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.actions}>
          <SecondaryButton label="See More" onPress={() => {}} />
          <PrimaryButton label="Submit Your Video" onPress={onSubmitPress} />
        </View>
      </View>
    </ModalWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: AppColors.background,
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 56,
    paddingBottom: 24,
  },
  topBar: {
    alignItems: 'flex-end',
    marginBottom: 24,
  },
  closeButton: {
    alignItems: 'center',
    borderColor: AppColors.border,
    borderRadius: 16,
    borderWidth: 1,
    height: 40,
    justifyContent: 'center',
    width: 40,
  },
  closePressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  closeIcon: {
    color: AppColors.textPrimary,
    fontSize: 16,
    fontWeight: '700',
  },
  headerRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  brand: {
    color: AppColors.textPrimary,
    fontSize: 32,
    fontWeight: '700',
  },
  days: {
    color: AppColors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'right',
  },
  description: {
    color: AppColors.textSecondary,
    fontSize: 16,
    marginBottom: 24,
  },
  sectionLabel: {
    color: AppColors.textMeta,
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 16,
  },
  examplesRow: {
    gap: 16,
    marginBottom: 24,
  },
  exampleCard: {
    alignItems: 'center',
    backgroundColor: AppColors.surface,
    borderColor: AppColors.border,
    borderRadius: 16,
    borderWidth: 1,
    height: 104,
    justifyContent: 'center',
    width: 96,
  },
  exampleText: {
    color: AppColors.textSecondary,
    fontSize: 12,
  },
  actions: {
    gap: 16,
    marginTop: 'auto',
  },
});

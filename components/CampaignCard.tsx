import { Pressable, StyleSheet, Text, View } from 'react-native';

import { AppColors } from '@/constants/colors';
import { Campaign } from '@/types/campaign';

type CampaignCardProps = {
  campaign: Campaign;
  onPress: () => void;
};

export function CampaignCard({ campaign, onPress }: CampaignCardProps) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.row}>
        <Text style={styles.brand}>{campaign.brand}</Text>
        <Text style={styles.days}>{campaign.daysLeft} Days Left</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.meta}>${campaign.payout} per video</Text>
        <Text style={styles.meta}>{campaign.deadline}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: AppColors.surface,
    borderColor: AppColors.border,
    borderRadius: 20,
    borderWidth: 1,
    gap: 16,
    padding: 16,
  },
  pressed: {
    borderRadius: 22,
    opacity: 0.88,
    transform: [{ scale: 0.98 }],
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  brand: {
    color: AppColors.textPrimary,
    fontSize: 28,
    fontWeight: '700',
  },
  days: {
    color: AppColors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'right',
  },
  meta: {
    color: AppColors.textPrimary,
    fontSize: 14,
  },
});

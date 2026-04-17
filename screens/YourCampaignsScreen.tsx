import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

import { StatusIndicator } from '@/components/StatusIndicator';
import { AppColors } from '@/constants/colors';
import { initialSubmissions } from '@/data/mockCampaigns';
import { CampaignSubmission, SubmissionStatus } from '@/types/campaign';

const statusLabelMap: Record<SubmissionStatus, string> = {
  approved: 'Approved',
  pending: 'Pending',
  rejected: 'Rejected',
};

export function YourCampaignsScreen() {
  const params = useLocalSearchParams<{
    campaignId?: string;
    brand?: string;
    status?: string;
  }>();

  const submissions = useMemo(() => {
    if (!params.campaignId || !params.brand || !params.status) {
      return initialSubmissions;
    }

    const incomingSubmission: CampaignSubmission = {
      id: params.campaignId,
      brand: params.brand,
      status: params.status as SubmissionStatus,
    };

    const existingIndex = initialSubmissions.findIndex((item) => item.id === incomingSubmission.id);

    if (existingIndex === -1) {
      return [incomingSubmission, ...initialSubmissions];
    }

    return initialSubmissions.map((item, index) => (index === existingIndex ? incomingSubmission : item));
  }, [params.brand, params.campaignId, params.status]);

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Your Campaigns</Text>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {submissions.map((submission) => (
          <View key={submission.id} style={styles.row}>
            <Text style={styles.brand}>{submission.brand}</Text>
            <View style={styles.statusGroup}>
              <StatusIndicator status={submission.status} />
              <Text style={styles.statusLabel}>{statusLabelMap[submission.status]}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    backgroundColor: AppColors.background,
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
  },
  title: {
    color: AppColors.textPrimary,
    fontSize: 34,
    fontWeight: '700',
    marginBottom: 24,
  },
  list: {
    gap: 16,
    paddingBottom: 24,
  },
  row: {
    alignItems: 'center',
    backgroundColor: AppColors.surface,
    borderColor: AppColors.border,
    borderRadius: 20,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  brand: {
    color: AppColors.textPrimary,
    fontSize: 24,
    fontWeight: '700',
  },
  statusGroup: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  statusLabel: {
    color: AppColors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    minWidth: 68,
    textAlign: 'right',
  },
});

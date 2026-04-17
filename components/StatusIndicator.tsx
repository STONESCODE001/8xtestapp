import { StyleSheet, View } from 'react-native';

import { AppColors } from '@/constants/colors';
import { SubmissionStatus } from '@/types/campaign';

type StatusIndicatorProps = {
  status: SubmissionStatus;
};

export function StatusIndicator({ status }: StatusIndicatorProps) {
  return <View style={[styles.dot, styles[status]]} />;
}

const styles = StyleSheet.create({
  dot: {
    borderRadius: 999,
    height: 22,
    width: 22,
  },
  approved: {
    backgroundColor: AppColors.statusApproved,
  },
  pending: {
    backgroundColor: AppColors.statusPending,
  },
  rejected: {
    backgroundColor: AppColors.statusRejected,
  },
});

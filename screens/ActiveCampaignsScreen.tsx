import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import { CampaignCard } from '@/components/CampaignCard';
import { CampaignModal } from '@/components/modals/CampaignModal';
import { SubmitModal } from '@/components/modals/SubmitModal';
import { SuccessModal } from '@/components/modals/SuccessModal';
import { AppColors } from '@/constants/colors';
import { activeCampaigns } from '@/data/mockCampaigns';
import { Campaign } from '@/types/campaign';

export function ActiveCampaignsScreen() {
  const router = useRouter();
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [isCampaignModalOpen, setCampaignModalOpen] = useState(false);
  const [isSubmitModalOpen, setSubmitModalOpen] = useState(false);
  const [isSuccessModalOpen, setSuccessModalOpen] = useState(false);

  const handleSelectCampaign = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setCampaignModalOpen(true);
  };

  const handleSubmitVideo = () => {
    setSubmitModalOpen(false);
    setSuccessModalOpen(true);
  };

  const handleSuccessClose = () => {
    setSuccessModalOpen(false);
    setCampaignModalOpen(false);
    setSelectedCampaign(null);
    router.navigate({
      pathname: '/(tabs)/your-campaigns',
      params: {
        campaignId: selectedCampaign?.id,
        brand: selectedCampaign?.brand,
        status: 'pending',
      },
    });
  };

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Active Campaigns</Text>
      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {activeCampaigns.map((campaign) => (
          <CampaignCard key={campaign.id} campaign={campaign} onPress={() => handleSelectCampaign(campaign)} />
        ))}
      </ScrollView>

      <CampaignModal
        campaign={selectedCampaign}
        onClose={() => {
          setCampaignModalOpen(false);
          setSelectedCampaign(null);
        }}
        onSubmitPress={() => setSubmitModalOpen(true)}
        visible={isCampaignModalOpen}
      />

      <SubmitModal
        campaignName={selectedCampaign?.brand ?? ''}
        onClose={() => setSubmitModalOpen(false)}
        onSubmit={handleSubmitVideo}
        visible={isSubmitModalOpen}
      />

      <SuccessModal onClose={handleSuccessClose} visible={isSuccessModalOpen} />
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
});

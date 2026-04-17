import { Campaign, CampaignSubmission } from '@/types/campaign';

export const activeCampaigns: Campaign[] = [
  {
    id: 'costco',
    brand: 'Costco',
    payout: 200,
    deadline: 'May 10, 2026',
    daysLeft: 7,
    description: 'Create a short lifestyle video featuring Costco finds.',
    examples: ['Unboxing', 'Shopping Vlog', 'Top Picks', 'Family Haul'],
  },
  {
    id: 'walmart',
    brand: 'Walmart',
    payout: 200,
    deadline: 'May 14, 2026',
    daysLeft: 11,
    description: 'Show your everyday essentials and quick in-store experience.',
    examples: ['Store Tour', 'Budget Basket', 'Weekly Refill', 'Review'],
  },
];

export const initialSubmissions: CampaignSubmission[] = [
  { id: 'costco', brand: 'Costco', status: 'approved' },
  { id: 'walmart', brand: 'Walmart', status: 'pending' },
  { id: '8x', brand: '8x', status: 'rejected' },
];

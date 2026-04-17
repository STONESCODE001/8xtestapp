export type Campaign = {
  id: string;
  brand: string;
  payout: number;
  deadline: string;
  daysLeft: number;
  description: string;
  examples: string[];
};

export type SubmissionStatus = 'approved' | 'pending' | 'rejected';

export type CampaignSubmission = {
  id: string;
  brand: string;
  status: SubmissionStatus;
};

'use client';

import AssessmentContainer from '@/components/AssessmentContainer';

export default function AssessmentPage() {
  // Get Tally Form ID from environment variable
  const tallyFormId = process.env.NEXT_PUBLIC_TALLY_FORM_ID || 'YOUR_FORM_ID';

  return <AssessmentContainer tallyFormId={tallyFormId} />;
}

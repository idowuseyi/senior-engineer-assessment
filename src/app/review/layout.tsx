import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reviewer Dashboard | Assessment Platform',
  description: 'Internal dashboard for reviewing candidate assessments',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ReviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

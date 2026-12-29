import LegalPageShell from '@/components/towns/legal_page_shell';

export const metadata = {
  title: 'Privacy Policy — ToffeeTowns.fun',
  description: 'How toffeetowns.fun protects citizen names, emails, Passport preferences, and child safety.',
};

const SECTIONS = [
  {
    heading: '1. What We Collect',
    paragraphs: [
      'When you register for a free Citizen Passport, we collect your chosen display name and email address through Firebase Authentication, plus non-sensitive reading preferences such as your selected theme, bookmarks, and puzzle progress.',
      'Payment card or UPI details are never stored on our servers—live coin purchases are processed securely through Razorpay once enabled.',
    ],
  },
  {
    heading: '2. Child & Teen Privacy',
    paragraphs: [
      'We keep public profiles strictly private: no open chat rooms, no public email display, and no third-party ad tracking aimed at children.',
      'Parents or guardians may request access to, correction of, or deletion of a child’s Passport account anytime by writing to hello@toffeetowns.fun.',
    ],
  },
  {
    heading: '3. Local Storage & Cookies',
    paragraphs: [
      'We use essential browser storage to remember your theme (Chocolate or Greenlight), saved riddle attempts, paused puzzle progress, and session login state.',
    ],
  },
  {
    heading: '4. Data Security',
    paragraphs: [
      'Citizen profiles are scoped inside Firebase Cloud Firestore under strict security rules, and wallet mutations are designed to run strictly on verified server endpoints.',
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageShell
      eyebrow="Town Hall Charter · Privacy"
      title="Privacy"
      accent="Policy."
      description="How we safeguard citizen names, emails, bookmarks, and family trust across ToffeeTowns."
      sections={SECTIONS}
    />
  );
}


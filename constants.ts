import { AccountType, Email, FileDoc, Status, Task } from './types';

export const EMAILS: Email[] = [
  {
    id: 'e1',
    subject: 'Project Phoenix Update',
    sender: 'Sarah Connor',
    account: AccountType.AXION,
    date: '10:42 AM',
    preview: 'Here is the latest status report on Project Phoenix. We are ahead of schedule...',
    isUrgent: true,
    read: false
  },
  {
    id: 'e2',
    subject: 'Q3 Financial Projections',
    sender: 'John Doe',
    account: AccountType.MA_HEALTHCARE,
    date: '9:15 AM',
    preview: 'Attached are the Q3 financial projections for your review before the board meeting.',
    isUrgent: true,
    read: false
  },
  {
    id: 'e3',
    subject: 'Your Weekly Newsletter',
    sender: 'Tech Digest',
    account: AccountType.PERSONAL,
    date: 'Yesterday',
    preview: 'Top stories in tech this week: AI advancements, market trends, and more.',
    read: true
  },
  {
    id: 'e4',
    subject: 'Re: Meeting Follow-up',
    sender: 'Jane Smith',
    account: AccountType.MA_HEALTHCARE,
    date: 'Yesterday',
    preview: 'Thanks for the meeting. I will have the documents ready by EOD.',
    read: true
  },
  {
    id: 'e5',
    subject: 'Internal Memo: New Policies',
    sender: 'HR Department',
    account: AccountType.AXION,
    date: 'Oct 28',
    preview: 'Please review the updated company policies regarding remote work.',
    read: true
  },
  {
    id: 'e6',
    subject: 'Your flight confirmation',
    sender: 'United Airlines',
    account: AccountType.PERSONAL,
    date: 'Oct 27',
    preview: 'Your flight to New York has been confirmed. See details inside.',
    read: false
  },
  {
    id: 'e7',
    subject: 'Urgent: Action Required',
    sender: 'IT Support',
    account: AccountType.MA_HEALTHCARE,
    date: 'Oct 26',
    preview: 'Your password is set to expire in 2 days. Please update it immediately.',
    isUrgent: true,
    read: false
  }
];

export const TASKS: Task[] = [
  {
    id: 't1',
    title: 'Review M&A Proposal Draft',
    date: 'Oct 27, 2024',
    account: AccountType.AXION,
    status: Status.IN_PROGRESS,
    priority: 'High'
  },
  {
    id: 't2',
    title: 'Client Sync: Healthcare Advisors',
    date: 'Oct 27, 2024',
    account: AccountType.MA_HEALTHCARE,
    status: Status.SCHEDULED,
    priority: 'Medium'
  },
  {
    id: 't3',
    title: 'Respond to Family Emails',
    date: 'Oct 28, 2024',
    account: AccountType.PERSONAL,
    status: Status.TO_DO,
    priority: 'Low'
  },
  {
    id: 't4',
    title: 'Prepare Quarterly Report',
    date: 'Nov 1, 2024',
    account: AccountType.AXION,
    status: Status.TO_DO,
    priority: 'High'
  },
  {
    id: 't5',
    title: 'Update Project Timeline',
    date: 'Nov 3, 2024',
    account: AccountType.MA_HEALTHCARE,
    status: Status.IN_PROGRESS,
    priority: 'Medium'
  }
];

export const FILES: FileDoc[] = [
  {
    id: 'f1',
    name: 'Quarterly Financial Review.xlsx',
    date: 'Oct 24, 2023',
    account: AccountType.AXION,
    type: 'xlsx'
  },
  {
    id: 'f2',
    name: 'Healthcare Merger Proposal.pdf',
    date: 'Oct 23, 2023',
    account: AccountType.MA_HEALTHCARE,
    type: 'pdf'
  },
  {
    id: 'f3',
    name: 'Personal Budget Sheet.numbers',
    date: 'Oct 22, 2023',
    account: AccountType.PERSONAL,
    type: 'numbers'
  },
  {
    id: 'f4',
    name: 'Marketing Strategy Deck.pptx',
    date: 'Oct 21, 2023',
    account: AccountType.AXION,
    type: 'pptx'
  },
  {
    id: 'f5',
    name: 'Patient Data Analysis.csv',
    date: 'Oct 20, 2023',
    account: AccountType.MA_HEALTHCARE,
    type: 'csv'
  },
  {
    id: 'f6',
    name: 'Vacation Itinerary.pdf',
    date: 'Oct 19, 2023',
    account: AccountType.PERSONAL,
    type: 'pdf'
  },
  {
    id: 'f7',
    name: 'Project Phoenix - Phase 1.docx',
    date: 'Oct 18, 2023',
    account: AccountType.AXION,
    type: 'docx'
  },
  {
    id: 'f8',
    name: 'Due Diligence Checklist.pdf',
    date: 'Oct 17, 2023',
    account: AccountType.MA_HEALTHCARE,
    type: 'pdf'
  }
];

export const ACCOUNT_COLORS: Record<AccountType, string> = {
  [AccountType.AXION]: 'orange',
  [AccountType.MA_HEALTHCARE]: 'blue',
  [AccountType.PERSONAL]: 'green'
};

export const ACCOUNT_INITIALS: Record<AccountType, string> = {
  [AccountType.AXION]: 'A',
  [AccountType.MA_HEALTHCARE]: 'M&A',
  [AccountType.PERSONAL]: 'G'
};

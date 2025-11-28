import { placeholderImages } from './placeholder-images';

const getImageUrl = (id: string) =>
  placeholderImages.find((p) => p.id === id)?.imageUrl || '';

export const members = [
  {
    id: 'm1',
    name: 'Alex Johnson',
    email: 'alex.j@university.edu',
    role: 'President',
    joinedDate: '2023-09-01',
    avatarUrl: getImageUrl('avatar-1'),
    status: 'Active',
  },
  {
    id: 'm2',
    name: 'Maria Garcia',
    email: 'maria.g@university.edu',
    role: 'Vice President',
    joinedDate: '2023-09-05',
    avatarUrl: getImageUrl('avatar-2'),
    status: 'Active',
  },
  {
    id: 'm3',
    name: 'David Chen',
    email: 'david.c@university.edu',
    role: 'Treasurer',
    joinedDate: '2023-09-10',
    avatarUrl: getImageUrl('avatar-3'),
    status: 'Active',
  },
  {
    id: 'm4',
    name: 'Sophia Patel',
    email: 'sophia.p@university.edu',
    role: 'Member',
    joinedDate: '2023-10-02',
    avatarUrl: getImageUrl('avatar-4'),
    status: 'Active',
  },
  {
    id: 'm5',
    name: 'James Williams',
    email: 'james.w@university.edu',
    role: 'Member',
    joinedDate: '2024-01-15',
    avatarUrl: getImageUrl('avatar-5'),
    status: 'Inactive',
  },
  {
    id: 'm6',
    name: 'Linda Brown',
    email: 'linda.b@university.edu',
    role: 'Member',
    joinedDate: '2024-02-20',
    avatarUrl: getImageUrl('avatar-6'),
    status: 'Active',
  },
];

export const events = [
  {
    id: 'e1',
    title: 'Fall Kick-off Meeting',
    date: new Date(new Date().setDate(new Date().getDate() + 7)),
    location: 'Student Union, Room 301',
    description: 'Join us for our first meeting of the semester! We will introduce the new board, discuss upcoming events, and have some fun icebreakers.',
    imageUrl: getImageUrl('event-1'),
    attendees: 45,
  },
  {
    id: 'e2',
    title: 'Industry Networking Night',
    date: new Date(new Date().setDate(new Date().getDate() + 21)),
    location: 'Engineering Hall, Atrium',
    description: 'Meet professionals from top companies in the field. A great opportunity to network and learn about career paths. Business casual attire.',
    imageUrl: getImageUrl('event-2'),
    attendees: 120,
  },
  {
    id: 'e3',
    title: 'Guest Lecture: AI in Modern Applications',
    date: new Date(new Date().setDate(new Date().getDate() + 35)),
    location: 'Online (Zoom)',
    description: 'A special lecture by Dr. Evelyn Reed, a leading researcher in applied artificial intelligence. Link will be sent to registered attendees.',
    imageUrl: getImageUrl('event-3'),
    attendees: 80,
  },
   {
    id: 'e4',
    title: 'Annual Hackathon',
    date: new Date(new Date().setDate(new Date().getDate() + 60)),
    location: 'Computer Science Building',
    description: '24 hours of coding, innovation, and fun. Form teams and build something amazing. Prizes for top 3 teams. Food and drinks provided.',
    imageUrl: getImageUrl('event-4'),
    attendees: 75,
  },
];

export const communications = [
  {
    id: 'c1',
    author: 'Alex Johnson',
    avatarUrl: getImageUrl('avatar-1'),
    content: "Hey everyone, just a reminder that our Fall Kick-off Meeting is next week. Please RSVP on the events page so we can get a headcount for pizza!",
    timestamp: '2 hours ago',
  },
  {
    id: 'c2',
    author: 'Maria Garcia',
    avatarUrl: getImageUrl('avatar-2'),
    content: "We're looking for volunteers for the upcoming Industry Networking Night. It's a great way to get involved and meet professionals. DM me if you're interested!",
    timestamp: '1 day ago',
  },
  {
    id: 'c3',
    author: 'David Chen',
    avatarUrl: getImageUrl('avatar-3'),
    content: "Membership dues for the new semester are now being collected. You can pay via the link on our club's homepage. Thanks!",
    timestamp: '3 days ago',
  },
];

export const committees = [
    {
        id: 'comm1',
        name: 'Events Committee',
        slug: 'events-committee',
        description: 'Plans and executes all club events, from socials to workshops.',
        membersCount: 8,
    },
    {
        id: 'comm2',
        name: 'Marketing & Outreach',
        slug: 'marketing-outreach',
        description: 'Manages social media, creates promotional materials, and recruits new members.',
        membersCount: 5,
    },
    {
        id: 'comm3',
        name: 'Finance Committee',
        slug: 'finance-committee',
        description: 'Handles the club budget, fundraising, and sponsorships.',
        membersCount: 3,
    }
];

export const tasks = {
    'events-committee': [
        { id: 't1', title: 'Book room for Networking Night', status: 'Done', assignee: 'Maria G.' },
        { id: 't2', title: 'Order catering for Kick-off Meeting', status: 'In Progress', assignee: 'Alex J.' },
        { id: 't3', title: 'Finalize guest list for AI lecture', status: 'To Do', assignee: 'Sophia P.' },
        { id: 't4', title: 'Design flyer for Hackathon', status: 'To Do', assignee: 'Maria G.' },
    ],
    'marketing-outreach': [
        { id: 't5', title: 'Post about Kick-off meeting on Instagram', status: 'Done', assignee: 'David C.' },
        { id: 't6', title: 'Draft email announcement for Networking Night', status: 'In Progress', assignee: 'Linda B.' },
        { id: 't7', title: 'Design new recruitment posters', status: 'To Do', assignee: 'James W.' },
    ],
    'finance-committee': [
        { id: 't8', title: 'Finalize budget for Fall semester', status: 'Done', assignee: 'David C.' },
        { id: 't9', title: 'Reach out to 3 potential sponsors', status: 'In Progress', assignee: 'David C.' },
    ],
};

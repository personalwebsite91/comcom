import { Community, Announcement, Meeting } from './types';

// Helper to get consistent images
const getImg = (keyword: string) => `https://source.unsplash.com/featured/?${keyword}`;
// Since source.unsplash can be flaky, I will use specific IDs or high quality generic URLs where possible.

export const INDIAN_COMMUNITIES: Community[] = [
  {
    id: 'c1',
    name: 'Bangalore Startups',
    description: 'The hub for techies, founders, and VCs in the Silicon Valley of India. Join the disruption.',
    location: 'Koramangala, Bengaluru',
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop&q=60', // Tech team
    members: 12500,
    category: 'Technology',
  },
  {
    id: 'c2',
    name: 'Mumbai Fintech',
    description: 'Discussing the future of finance, UPI, and blockchain in the financial capital.',
    location: 'Bandra Kurla Complex, Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop&q=60', // Skyscraper
    members: 8400,
    category: 'Finance',
  },
  {
    id: 'c3',
    name: 'Desi Food Explorers',
    description: 'From street food to fine dining, celebrating the spices of India.',
    location: 'Chandni Chowk, Delhi',
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800&auto=format&fit=crop&q=60', // Biryani
    members: 45000,
    category: 'Lifestyle',
  },
  {
    id: 'c4',
    name: 'UPSC Aspirants Circle',
    description: 'Daily notes, motivation, and strategy for India\'s toughest exam.',
    location: 'Mukherjee Nagar, Delhi',
    imageUrl: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=60', // Study
    members: 120000,
    category: 'Education',
  },
  {
    id: 'c5',
    name: 'Gully Cricket Club',
    description: 'Live match discussions, fantasy leagues, and pure passion for the game.',
    location: 'Shivaji Park, Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&auto=format&fit=crop&q=60', // Cricket
    members: 250000,
    category: 'Sports',
  },
  {
    id: 'c6',
    name: 'Indian Classical Arts',
    description: 'Preserving Carnatic, Hindustani, Kathak, and Bharatanatyam traditions.',
    location: 'Mylapore, Chennai',
    imageUrl: 'https://images.unsplash.com/photo-1534125899981-d248c8b449b2?w=800&auto=format&fit=crop&q=60', // Dance
    members: 3200,
    category: 'Art & Culture',
  },
  {
    id: 'c7',
    name: 'Sustainable Farming',
    description: 'Connecting organic farmers and agri-tech enthusiasts across rural India.',
    location: 'Pune, Maharashtra',
    imageUrl: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=800&auto=format&fit=crop&q=60', // Field
    members: 6700,
    category: 'Agriculture',
  },
  {
    id: 'c8',
    name: 'Bollywood Insider',
    description: 'Latest gossip, reviews, and casting calls from the heart of the film industry.',
    location: 'Andheri West, Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1518972559570-7cc1309f3229?w=800&auto=format&fit=crop&q=60', // Film
    members: 98000,
    category: 'Entertainment',
  },
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'a1',
    title: 'New Community Guidelines',
    content: 'Namaste Members! We have updated our data privacy policies to be compliant with the new DPDP Act 2023. Please check the Data Vault for the full legal document.',
    date: '2 hrs ago',
    author: 'Admin',
  },
  {
    id: 'a2',
    title: 'Grand Diwali Meetup 🪔',
    content: 'Join us for a virtual celebration this weekend! Dress code: Traditional. Sweets: Optional but recommended!',
    date: '1 day ago',
    author: 'Event Team',
  },
  {
    id: 'a3',
    title: 'Mentor Hour: scaling in Tier-2 Cities',
    content: 'Special session with Mr. Sharma on how to capture the Bharat market effectively.',
    date: '3 days ago',
    author: 'Moderator',
  }
];

export const MOCK_MEETINGS: Meeting[] = [
  {
    id: 'm1',
    title: 'Weekly Founders Huddle',
    time: 'Today, 6:00 PM IST',
    participants: 45,
    status: 'live',
  },
  {
    id: 'm2',
    title: 'Funding 101: Angel Investors',
    time: 'Tomorrow, 11:00 AM IST',
    participants: 128,
    status: 'scheduled',
  },
  {
    id: 'm3',
    title: 'Casual Friday Networking',
    time: 'Friday, 8:00 PM IST',
    participants: 0,
    status: 'scheduled',
  },
];

export const SIMULATED_MESSAGES = [
  "Has anyone tried the new government api for payments?",
  "Looking for a co-founder for a logistics startup based in Pune.",
  "Great session yesterday guys!",
  "Can someone share the slide deck from the meeting?",
  "Does anyone know a good patent lawyer in Delhi?",
  "The traffic in Silk Board is crazy today! 🚗",
  "Just closed our seed round! Thanks for the help everyone.",
  "Check out this new AI tool for vernancular languages."
];

export const SIMULATED_USERS = [
  "Rahul", "Priya", "Amit", "Sneha", "Vikram", "Anjali", "Rohan", "Kavya"
];

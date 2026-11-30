export type SessionFormat = "Audio" | "Chat" | "Video" | "Face to Face"

export type ExpertCategory =
  | "All"
  | "Anxiety & Stress"
  | "Relationships"
  | "Career & Work"
  | "Depression"
  | "Self-Growth"
  | "Sleep & Habits"

export type SortOption =
  | "Recommended"
  | "Highest Rated"
  | "Most Conversations"
  | "Earliest Available"

export interface PrototypeDateOption {
  id: string
  dayName: string
  dateNum: string
  monthLabel: string
  fullLabel: string
  available: boolean
  slots: string[]
}

export interface ExpertProfile {
  id: string
  name: string
  designation: string
  rating: number
  conversationsCount: number
  conversationsLabel: string
  experienceYears: number
  languages: string[]
  expertise: Exclude<ExpertCategory, "All">[]
  formats: SessionFormat[]
  nextAvailableLabel: string
  earliestOrder: number
  bio: string
  photoUrl: string
  avatarBg: string
  avatarAccent: string
  skinTone: string
  hairColor: string
  attireColor: string
  isPrototypeSample: true
  scheduleDates: PrototypeDateOption[]
}

export const EXPERT_CATEGORIES: ExpertCategory[] = [
  "All",
  "Anxiety & Stress",
  "Relationships",
  "Career & Work",
  "Depression",
  "Self-Growth",
  "Sleep & Habits",
]

export const ALL_SESSION_FORMATS: SessionFormat[] = [
  "Chat",
  "Audio",
  "Video",
  "Face to Face",
]

export const SORT_OPTIONS: SortOption[] = [
  "Recommended",
  "Highest Rated",
  "Most Conversations",
  "Earliest Available",
]

/**
 * Prototype sample expert profiles & placeholder schedules.
 * Clearly marked as prototype content where backend availability is unavailable.
 */
export const SAMPLE_EXPERTS: ExpertProfile[] = [
  {
    id: "ananya-mehta",
    name: "Dr. Ananya Mehta",
    designation: "Clinical Psychologist",
    rating: 4.9,
    conversationsCount: 1420,
    conversationsLabel: "1,420+ conversations",
    experienceYears: 8,
    languages: ["English", "Hindi"],
    expertise: ["Anxiety & Stress", "Depression", "Self-Growth"],
    formats: ["Video", "Audio", "Chat", "Face to Face"],
    nextAvailableLabel: "Today, 4:30 PM",
    earliestOrder: 1,
    bio: "Supports working professionals and students navigating persistent stress, emotional fatigue, and mood challenges using evidence-based CBT and mindfulness.",
    photoUrl: "/images/experts/ananya-mehta.jpg",
    avatarBg: "#F4EFF9",
    avatarAccent: "#DDD0EE",
    skinTone: "#EBB894",
    hairColor: "#201E2B",
    attireColor: "#52286F",
    isPrototypeSample: true,
    scheduleDates: [
      {
        id: "d1",
        dayName: "Mon",
        dateNum: "30",
        monthLabel: "Nov",
        fullLabel: "Mon, 30 Nov",
        available: true,
        slots: ["4:30 PM", "5:30 PM", "7:00 PM"],
      },
      {
        id: "d2",
        dayName: "Tue",
        dateNum: "01",
        monthLabel: "Dec",
        fullLabel: "Tue, 1 Dec",
        available: true,
        slots: ["10:30 AM", "12:00 PM", "3:30 PM", "6:00 PM"],
      },
      {
        id: "d3",
        dayName: "Wed",
        dateNum: "02",
        monthLabel: "Dec",
        fullLabel: "Wed, 2 Dec",
        available: false,
        slots: [],
      },
      {
        id: "d4",
        dayName: "Thu",
        dateNum: "03",
        monthLabel: "Dec",
        fullLabel: "Thu, 3 Dec",
        available: true,
        slots: ["11:00 AM", "2:30 PM", "5:00 PM"],
      },
      {
        id: "d5",
        dayName: "Fri",
        dateNum: "04",
        monthLabel: "Dec",
        fullLabel: "Fri, 4 Dec",
        available: true,
        slots: ["9:30 AM", "4:00 PM", "6:30 PM"],
      },
    ],
  },
  {
    id: "rohan-kulkarni",
    name: "Rohan Kulkarni",
    designation: "Counselling Psychologist",
    rating: 4.8,
    conversationsCount: 980,
    conversationsLabel: "980+ conversations",
    experienceYears: 6,
    languages: ["English", "Hindi", "Marathi"],
    expertise: ["Career & Work", "Anxiety & Stress", "Sleep & Habits"],
    formats: ["Video", "Audio", "Chat"],
    nextAvailableLabel: "Today, 5:15 PM",
    earliestOrder: 2,
    bio: "Works closely with early-career employees and students on burnout, performance pressure, decision clarity, and sustainable daily routines.",
    photoUrl: "/images/experts/rohan-kulkarni.jpg",
    avatarBg: "#EEF4FC",
    avatarAccent: "#D4E4FA",
    skinTone: "#DFA782",
    hairColor: "#201E2B",
    attireColor: "#3B5984",
    isPrototypeSample: true,
    scheduleDates: [
      {
        id: "d1",
        dayName: "Mon",
        dateNum: "30",
        monthLabel: "Nov",
        fullLabel: "Mon, 30 Nov",
        available: true,
        slots: ["5:15 PM", "6:30 PM", "8:00 PM"],
      },
      {
        id: "d2",
        dayName: "Tue",
        dateNum: "01",
        monthLabel: "Dec",
        fullLabel: "Tue, 1 Dec",
        available: true,
        slots: ["11:30 AM", "4:00 PM", "7:30 PM"],
      },
      {
        id: "d3",
        dayName: "Wed",
        dateNum: "02",
        monthLabel: "Dec",
        fullLabel: "Wed, 2 Dec",
        available: true,
        slots: ["10:00 AM", "1:30 PM", "6:00 PM"],
      },
      {
        id: "d4",
        dayName: "Thu",
        dateNum: "03",
        monthLabel: "Dec",
        fullLabel: "Thu, 3 Dec",
        available: false,
        slots: [],
      },
      {
        id: "d5",
        dayName: "Fri",
        dateNum: "04",
        monthLabel: "Dec",
        fullLabel: "Fri, 4 Dec",
        available: true,
        slots: ["12:00 PM", "3:00 PM", "5:30 PM"],
      },
    ],
  },
  {
    id: "meera-nair",
    name: "Meera Nair",
    designation: "Relationship Counsellor",
    rating: 4.9,
    conversationsCount: 1150,
    conversationsLabel: "1,150+ conversations",
    experienceYears: 7,
    languages: ["English", "Malayalam", "Hindi"],
    expertise: ["Relationships", "Self-Growth", "Anxiety & Stress"],
    formats: ["Video", "Chat", "Face to Face"],
    nextAvailableLabel: "Tomorrow, 11:00 AM",
    earliestOrder: 4,
    bio: "Specialises in healthy communication, personal boundaries, family dynamics, and navigating life transitions with empathy and structure.",
    photoUrl: "/images/experts/meera-nair.jpg",
    avatarBg: "#FEF7E3",
    avatarAccent: "#FDE7AE",
    skinTone: "#D99F78",
    hairColor: "#201E2B",
    attireColor: "#52286F",
    isPrototypeSample: true,
    scheduleDates: [
      {
        id: "d1",
        dayName: "Mon",
        dateNum: "30",
        monthLabel: "Nov",
        fullLabel: "Mon, 30 Nov",
        available: false,
        slots: [],
      },
      {
        id: "d2",
        dayName: "Tue",
        dateNum: "01",
        monthLabel: "Dec",
        fullLabel: "Tue, 1 Dec",
        available: true,
        slots: ["11:00 AM", "2:00 PM", "4:30 PM"],
      },
      {
        id: "d3",
        dayName: "Wed",
        dateNum: "02",
        monthLabel: "Dec",
        fullLabel: "Wed, 2 Dec",
        available: true,
        slots: ["10:30 AM", "3:30 PM", "6:00 PM"],
      },
      {
        id: "d4",
        dayName: "Thu",
        dateNum: "03",
        monthLabel: "Dec",
        fullLabel: "Thu, 3 Dec",
        available: true,
        slots: ["12:30 PM", "4:00 PM"],
      },
      {
        id: "d5",
        dayName: "Fri",
        dateNum: "04",
        monthLabel: "Dec",
        fullLabel: "Fri, 4 Dec",
        available: true,
        slots: ["11:00 AM", "5:00 PM"],
      },
    ],
  },
  {
    id: "kabir-verma",
    name: "Kabir Verma",
    designation: "Workplace & Stress Specialist",
    rating: 4.7,
    conversationsCount: 740,
    conversationsLabel: "740+ conversations",
    experienceYears: 5,
    languages: ["English", "Hindi"],
    expertise: ["Career & Work", "Sleep & Habits", "Anxiety & Stress"],
    formats: ["Audio", "Chat", "Video"],
    nextAvailableLabel: "Today, 6:00 PM",
    earliestOrder: 3,
    bio: "Helps professionals build emotional resilience against workplace pressure, imposter feelings, and sleep disruption.",
    photoUrl: "/images/experts/kabir-verma.jpg",
    avatarBg: "#ECF7F1",
    avatarAccent: "#CBEAD9",
    skinTone: "#E6B28D",
    hairColor: "#201E2B",
    attireColor: "#2D9B6C",
    isPrototypeSample: true,
    scheduleDates: [
      {
        id: "d1",
        dayName: "Mon",
        dateNum: "30",
        monthLabel: "Nov",
        fullLabel: "Mon, 30 Nov",
        available: true,
        slots: ["6:00 PM", "7:30 PM"],
      },
      {
        id: "d2",
        dayName: "Tue",
        dateNum: "01",
        monthLabel: "Dec",
        fullLabel: "Tue, 1 Dec",
        available: true,
        slots: ["9:30 AM", "1:00 PM", "5:30 PM"],
      },
      {
        id: "d3",
        dayName: "Wed",
        dateNum: "02",
        monthLabel: "Dec",
        fullLabel: "Wed, 2 Dec",
        available: true,
        slots: ["11:30 AM", "4:30 PM"],
      },
      {
        id: "d4",
        dayName: "Thu",
        dateNum: "03",
        monthLabel: "Dec",
        fullLabel: "Thu, 3 Dec",
        available: true,
        slots: ["10:00 AM", "3:00 PM", "7:00 PM"],
      },
      {
        id: "d5",
        dayName: "Fri",
        dateNum: "04",
        monthLabel: "Dec",
        fullLabel: "Fri, 4 Dec",
        available: false,
        slots: [],
      },
    ],
  },
  {
    id: "priya-deshmukh",
    name: "Dr. Priya Deshmukh",
    designation: "Counselling Psychologist",
    rating: 4.9,
    conversationsCount: 1680,
    conversationsLabel: "1,680+ conversations",
    experienceYears: 10,
    languages: ["English", "Hindi", "Marathi"],
    expertise: ["Depression", "Relationships", "Self-Growth"],
    formats: ["Video", "Audio", "Face to Face"],
    nextAvailableLabel: "Tomorrow, 10:00 AM",
    earliestOrder: 5,
    bio: "Provides calm, structured long-term emotional support for mood regulation, grief, self-esteem, and interpersonal healing.",
    photoUrl: "/images/experts/priya-deshmukh.jpg",
    avatarBg: "#F4EFF9",
    avatarAccent: "#DDD0EE",
    skinTone: "#E4AF8A",
    hairColor: "#201E2B",
    attireColor: "#52286F",
    isPrototypeSample: true,
    scheduleDates: [
      {
        id: "d1",
        dayName: "Mon",
        dateNum: "30",
        monthLabel: "Nov",
        fullLabel: "Mon, 30 Nov",
        available: false,
        slots: [],
      },
      {
        id: "d2",
        dayName: "Tue",
        dateNum: "01",
        monthLabel: "Dec",
        fullLabel: "Tue, 1 Dec",
        available: true,
        slots: ["10:00 AM", "12:30 PM", "4:00 PM"],
      },
      {
        id: "d3",
        dayName: "Wed",
        dateNum: "02",
        monthLabel: "Dec",
        fullLabel: "Wed, 2 Dec",
        available: true,
        slots: ["11:00 AM", "3:00 PM", "5:30 PM"],
      },
      {
        id: "d4",
        dayName: "Thu",
        dateNum: "03",
        monthLabel: "Dec",
        fullLabel: "Thu, 3 Dec",
        available: true,
        slots: ["10:30 AM", "2:00 PM"],
      },
      {
        id: "d5",
        dayName: "Fri",
        dateNum: "04",
        monthLabel: "Dec",
        fullLabel: "Fri, 4 Dec",
        available: true,
        slots: ["11:30 AM", "4:30 PM"],
      },
    ],
  },
  {
    id: "siddharth-rao",
    name: "Siddharth Rao",
    designation: "Mental Wellbeing Coach",
    rating: 4.8,
    conversationsCount: 620,
    conversationsLabel: "620+ conversations",
    experienceYears: 4,
    languages: ["English", "Kannada", "Hindi"],
    expertise: ["Sleep & Habits", "Career & Work", "Self-Growth"],
    formats: ["Chat", "Audio", "Video"],
    nextAvailableLabel: "Today, 7:15 PM",
    earliestOrder: 6,
    bio: "Guides college students and young professionals in building emotional balance, focus habits, and restorative sleep routines.",
    photoUrl: "/images/experts/siddharth-rao.jpg",
    avatarBg: "#EEF4FC",
    avatarAccent: "#D4E4FA",
    skinTone: "#D89E77",
    hairColor: "#201E2B",
    attireColor: "#52286F",
    isPrototypeSample: true,
    scheduleDates: [
      {
        id: "d1",
        dayName: "Mon",
        dateNum: "30",
        monthLabel: "Nov",
        fullLabel: "Mon, 30 Nov",
        available: true,
        slots: ["7:15 PM", "8:30 PM"],
      },
      {
        id: "d2",
        dayName: "Tue",
        dateNum: "01",
        monthLabel: "Dec",
        fullLabel: "Tue, 1 Dec",
        available: true,
        slots: ["1:00 PM", "5:00 PM", "7:00 PM"],
      },
      {
        id: "d3",
        dayName: "Wed",
        dateNum: "02",
        monthLabel: "Dec",
        fullLabel: "Wed, 2 Dec",
        available: true,
        slots: ["10:00 AM", "4:00 PM", "6:30 PM"],
      },
      {
        id: "d4",
        dayName: "Thu",
        dateNum: "03",
        monthLabel: "Dec",
        fullLabel: "Thu, 3 Dec",
        available: true,
        slots: ["11:30 AM", "6:00 PM"],
      },
      {
        id: "d5",
        dayName: "Fri",
        dateNum: "04",
        monthLabel: "Dec",
        fullLabel: "Fri, 4 Dec",
        available: true,
        slots: ["12:30 PM", "5:30 PM"],
      },
    ],
  },
]

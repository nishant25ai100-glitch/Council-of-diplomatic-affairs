import { Committee, TeamMember, ScheduleDay } from "./types";

export const CONFIG = {
  registrationUrl: "https://docs.google.com/forms/d/e/1FAIpQLSeItiD58WkxK9T5kDm_CIRXALcQLTaXaVmVeVu-UVslkLyf-w/viewform?usp=header",
  dates: "23rd–25th Dec, 2026",
day1: "23rd Dec",
day2: "24th Dec",
day3: "25th Dec",
  fee: "₹1,799",
  deadline: "Dec 20th"
};

export const COMMITTEES_DATA: Committee[] = [
  {
    id: "unsc",
    acronym: "UNSC",
    name: "United Nations Security Council",
    description: "A committee focused on international peace, security and diplomacy.",
    agenda: "AI Weaponization",
  },
  {
    id: "unw",
    acronym: "UNW",
    name: "United Nations Entity for Gender Equality and the Empowerment of Women",
    description: "A committee dedicated to gender equality, women's rights and empowerment.",
    agenda: "Agenda to be announced",
  },
  {
    id: "ipl",
    acronym: "IPL",
    name: "Indian Premier League",
    description: "A simulation of the Indian Premier League, exploring cricket, strategy and franchise dynamics.",
    agenda: "Agenda to be announced",
  },
  {
    id: "lok-sabha",
    acronym: "LOK SABHA",
    name: "Lok Sabha + Rajneeti",
    description: "A parliamentary simulation focused on Indian politics and governance.",
    agenda: "Agenda to be announced",
  },
  {
    id: "ip",
    acronym: "IP",
    name: "International Press",
    description: "A platform for journalism, reporting and media coverage of the conference.",
    agenda: "Conference coverage",
  },
];

export const TEAM_DATA: TeamMember[] = [
  { 
    initials: "SG", 
    name: "Aarav Mehta", 
    role: "Secretary General", 
    image: "https://lh3.googleusercontent.com/aida/AP1WRLuDHxuBVqyCWCSlRoVRR7NjN05cyNTfInFp1jANdI8R_7ph_A533FfSjLqDJaYdb-oghBQxvzOZjJVXGBquLqSXuSTOS2lpM_Vq4zVEalARPRG5WuyAxP4tTu53YC316yTQH2mj2QeYoiPPQGtXeZVNBj1yp6Nd-gcOTyRFWS8OZJl-eQQ2ZeJ5bw9KvC51030NEvu-7CEbr-H8V02OCdqdtmNsmnJAmhd5tTc1Q6ew0pl0_tEr8J8yCnM",
    bio: "Circuit veteran with over 15 conferences as delegate and chair, overseeing committee curriculum, procedural integrity, and executive board standards.", 
    ig: "#", ln: "#", email: "aarav@cdamun.com" 
  },
 {
  initials: "AK",
  name: "Aditya Kapadia",
  role: "Director General",
  image: "/team/aditya-kapadia.jpg",
  bio: "An accomplished MUN delegate who has won international and national Model United Nations conferences. Invited by the Government of Assam to a youth conference, he brings exceptional debating, public-speaking and diplomatic skills.",
  ig: "https://www.instagram.com/adkted.exe/",
  ln: "https://www.linkedin.com/in/aditya-kapadia-a7b044391/",
  email: ""
},
  { 
    initials: "AR", 
    name: "Aditya Rajpurohit", 
    role: "Founding Advisor", 
    image: "/team/aditya.jpg",
    bio: "Provides strategic counsel, governance oversight, and institutional guidance across all conference affairs.", 
    ig: "https://www.instagram.com/aad1tyeaa?obrf=MXUxazNsZGhqNGl4dg==", 
    ln: "#", 
    email: "rajpurohitaditya683@gmail.com" 
  },
  { 
    initials: "DJ", 
    name: "Dhruv Raj Jain",
    role: "Head of Relations",
    image: "/team/dhruv.jpg", 
    bio: "Manages school and collegiate delegation relations, group registrations, and institutional partnerships.", 
    ig: "https://instagram.com/dhruv_raj_jain", 
    ln: "https://www.linkedin.com/in/dhruv-raj-jain-53a3b4363?utm_source=share_via&utm_content=profile&utm_medium=member_android", 
    email: "dhruvrajjain1@gmail.com" 
  },
  { 
    initials: "MJ", 
    name: "Mustafa Jaipuri", 
    role: "Head of Operations", 
    image: "/team/mustafa.jpg",
    bio: "Oversees on-ground volunteer teams, session coordination, and hall management during the three-day conference.", 
    ig: "https://instagram.com/mustafajaipuri", 
    ln: "https://www.linkedin.com/in/mustafa-jaipuri-b4434b35a?utm_source=share_via&utm_content=profile&utm_medium=member_android", 
    email: "jaipurimustafa@gmail.com" 
  },
  { 
    initials: "NG", 
    name: "Nishant Garg", 
    role: "Head of Technology",
    image: "/team/nishant.jpg",
    bio: "Builds and maintains the conference digital infrastructure, registration systems, and live media services.", 
    ig: "https://instagram.com/nishant.__garg", 
    ln: "https://www.linkedin.com/in/nishant-garg9929/?isSelfProfile=true", 
    email: "gargnishant498@gmail.com" 
  },
  { 
    initials: "PN", 
    name: "Priyal Narwani", 
    role: "Head of Marketing", 
    image: "/team/priyal.jpg",
    bio: "Drives conference branding, media partnerships, and digital delegate outreach across schools and universities.", 
    ig: "https://instagram.com/priyalnarwanii", 
    ln: "#", 
    email: "Priyalpriyalnarwani@gamil.com" 
  },
  { 
  initials: "PS",
  name: "Pratham Suarana",
  role: "Content Head",
  image: "",
  bio: "Leads content development and editorial strategy for CDA MUN 2026, contributing to conference communication and digital storytelling.",
  ig: "#",
  ln: "#",
  email: ""
}
];

export const SCHEDULE_DATA: ScheduleDay[] = [
  {
    dayName: "Day 1",
    dateStr: "23th Dec",
    items: [
      {
        time: "04:00 PM - 05:30 PM",
        title: "Opening Ceremony & Felicitation",
        desc: "Formal conference inauguration and felicitation of the Chief Guest and dignitaries."
      },
      {
        time: "05:30 PM - 06:30 PM",
        title: "Keynote & Sponsor Addresses",
        desc: "Keynote address by the Chief Guest and presentations by conference sponsors."
      },
      {
        time: "06:30 PM - 08:00 PM",
        title: "Live Social: Vivek & Band",
        desc: "Live musical performance by Vivek and band, followed by delegate socials and networking."
      }
    ]
  },
  {
    dayName: "Day 2",
    dateStr: "24th Dec",
    items: [
      {
        time: "10:00 AM - 10:30 AM",
        title: "Delegate Arrival & Check-In",
        desc: "Chamber registration, attendance verification, and committee briefing."
      },
      {
        time: "10:30 AM - 12:30 PM",
        title: "Committee Session I",
        desc: "Roll call, formal agenda adoption, opening speeches, and General Speakers List."
      },
      {
        time: "12:30 PM - 01:30 PM",
        title: "Lunch Break & Lobbying",
        desc: "Lunch service and informal unmoderated lobbying."
      },
      {
        time: "01:35 PM - 04:35 PM",
        title: "Committee Session II",
        desc: "Working paper drafting, moderated caucuses, and crisis updates."
      },
      {
        time: "04:35 PM - 05:15 PM",
        title: "High Tea & Informal Caucus",
        desc: "Refreshment break and cross-bloc consultations."
      },
      {
        time: "05:30 PM onwards",
        title: "Delegate Socials",
        desc: "Evening cultural events, entertainment, and delegate mixer."
      }
    ]
  },
  {
    dayName: "Day 3",
    dateStr: "25th Dec",
    items: [
      {
        time: "10:00 AM - 10:30 AM",
        title: "Delegate Assembly & Roll Call",
        desc: "Morning attendance, chamber roll call, and briefing for final proceedings."
      },
      {
        time: "10:30 AM - 12:30 PM",
        title: "Committee Session III",
        desc: "Resolution drafting, amendment debates, and sponsor defense."
      },
      {
        time: "12:30 PM - 01:30 PM",
        title: "Lunch Break",
        desc: "Lunch service and informal bloc coordination."
      },
      {
        time: "01:35 PM - 04:35 PM",
        title: "Committee Session IV",
        desc: "Formal voting procedure, resolution passage, and committee adjournment."
      },
      {
        time: "04:35 PM - 05:35 PM",
        title: "Closing & Valedictory Ceremony",
        desc: "Announcement of committee awards, certificate distribution, and Secretariat closing address."
      }
    ]
  }
];

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import "dotenv/config";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});
const prisma = new PrismaClient({
  adapter,
});

async function main() {
  // Clean up existing data
  await prisma.talk.deleteMany();
  await prisma.speaker.deleteMany();

  // Create Speakers
  const speakersData = [
    {
      name: "Alice Johnson",
      role: "AI Researcher",
      bio: "Expert in NLP and Transformers.",
      linkedinUrl: "https://linkedin.com/in/alicejohnson",
    },
    {
      name: "Bob Smith",
      role: "ML Engineer",
      bio: "Focuses on scalable ML pipelines.",
      linkedinUrl: "https://linkedin.com/in/bobsmith",
    },
    {
      name: "Charlie Davis",
      role: "Data Scientist",
      bio: "Specializes in computer vision.",
      linkedinUrl: "https://linkedin.com/in/charliedavis",
    },
    {
      name: "Diana Evans",
      role: "CTO",
      bio: "Leading AI strategy at TechCorp.",
      linkedinUrl: "https://linkedin.com/in/dianaevans",
    },
    {
      name: "Ethan Hunt",
      role: "Security Analyst",
      bio: "AI in cybersecurity.",
      linkedinUrl: "https://linkedin.com/in/ethanhunt",
    },
    {
      name: "Fiona Gallagher",
      role: "Product Manager",
      bio: "Building AI-first products.",
      linkedinUrl: "https://linkedin.com/in/fionagallagher",
    },
    {
      name: "George Miller",
      role: "DevOps Engineer",
      bio: "MLOps and infrastructure.",
      linkedinUrl: "https://linkedin.com/in/georgemiller",
    },
    {
      name: "Hannah Lee",
      role: "Ethicist",
      bio: "AI Ethics and Governance.",
      linkedinUrl: "https://linkedin.com/in/hannahlee",
    },
    {
      name: "Ian Wright",
      role: "Researcher",
      bio: "Reinforcement Learning expert.",
      linkedinUrl: "https://linkedin.com/in/ianwright",
    },
    {
      name: "Jane Doe",
      role: "Full Stack Dev",
      bio: "Integrating AI into web apps.",
      linkedinUrl: "https://linkedin.com/in/janedoe",
    },
  ];

  const createdSpeakers = await Promise.all(
    speakersData.map((sp) => prisma.speaker.create({ data: sp })),
  );

  // Create Talks
  const baseDate = new Date();
  baseDate.setHours(9, 0, 0, 0); // Start at 9:00 AM

  const talksData = [
    {
      title: "Opening Keynote: The Future of AI",
      description: "A vision of what's to come in the next decade.",
      category: "Keynote",
      duration: 60,
      speakerIndices: [3], // Diana
    },
    {
      title: "Scaling Transformers efficiently",
      description: "Techniques for training large models on limited hardware.",
      category: "Technical",
      duration: 45,
      speakerIndices: [0, 1], // Alice, Bob
    },
    {
      title: "Computer Vision in Healthcare",
      description: "Diagnosing diseases with image recognition.",
      category: "Technical",
      duration: 45,
      speakerIndices: [2], // Charlie
    },
    {
      title: "AI Ethics: Navigating the Grey Areas",
      description: "Ensuring fair and unbiased AI systems.",
      category: "Panel",
      duration: 45,
      speakerIndices: [7, 4], // Hannah, Ethan
    },
    // Lunch Break (Logic handled in UI, or insert a gap in time)
    // Let's say Lunch is at 12:30 - 13:30.
    // Current time tracking needed.
    {
      title: "Building AI Products",
      description: "From research to production.",
      category: "Product",
      duration: 45,
      speakerIndices: [5], // Fiona
    },
    {
      title: "MLOps Best Practices",
      description: "Deploying and monitoring models.",
      category: "DevOps",
      duration: 45,
      speakerIndices: [6], // George
    },
    {
      title: "Reinforcement Learning 101",
      description: "Introduction to agents and environments.",
      category: "Workshop",
      duration: 60,
      speakerIndices: [8], // Ian
    },
    {
      title: "Closing Remarks & Networking",
      description: "Wrap up and community bonding.",
      category: "Social",
      duration: 30,
      speakerIndices: [9], // Jane
    },
  ];

  const currentTime = new Date(baseDate);

  for (let i = 0; i < talksData.length; i++) {
    const t = talksData[i];

    // Lunch break check: if it's around 12:15, add 60 mins
    if (
      currentTime.getHours() === 12 ||
      (currentTime.getHours() === 11 &&
        currentTime.getMinutes() + t.duration > 60)
    ) {
      // Simply enforce lunch at 12:30
      const lunchTime = new Date(baseDate);
      lunchTime.setHours(12, 30, 0, 0);
      if (currentTime < lunchTime) {
        // If we are before lunch, but adding this talk would cross it, or if we just want to align
        // Let's just sequentialize.
      }
      // Actually, let's hardcode start times for simplicity and better layout
    }
  }

  // Re-defining with explicit times to ensure Lunch is preserved
  // 09:00 - 10:00 Keynote
  // 10:15 - 11:00 Scaling
  // 11:15 - 12:00 Vision
  // 12:00 - 12:45 Ethics
  // 12:45 - 13:45 LUNCH (60 mins)
  // 13:45 - 14:30 Products
  // 14:45 - 15:30 MLOps
  // 15:45 - 16:45 RL
  // 17:00 - 17:30 Closing

  const schedule = [
    { start: "09:00", end: "10:00", idx: 0 },
    { start: "10:15", end: "11:00", idx: 1 },
    { start: "11:15", end: "12:00", idx: 2 },
    { start: "12:00", end: "12:45", idx: 3 },
    // Lunch gap
    { start: "13:45", end: "14:30", idx: 4 },
    { start: "14:45", end: "15:30", idx: 5 },
    { start: "15:45", end: "16:45", idx: 6 },
    { start: "17:00", end: "17:30", idx: 7 },
  ];

  const todayStr = new Date().toISOString().split("T")[0]; //

  for (const s of schedule) {
    const talkInfo = talksData[s.idx];
    const startTime = new Date(`${todayStr}T${s.start}:00`);
    const endTime = new Date(`${todayStr}T${s.end}:00`); 

    await prisma.talk.create({
      data: {
        title: talkInfo.title,
        description: talkInfo.description,
        category: talkInfo.category,
        startTime: startTime,
        endTime: endTime,
        location: "Main Hall",
        speakers: {
          connect: talkInfo.speakerIndices.map((i) => ({
            id: createdSpeakers[i].id,
          })),
        },
      },
    });
  }

  console.log("Seeding completed.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

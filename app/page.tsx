"use client";

import { useState } from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Hero } from "@/components/features/hero/Hero";
import { Letter } from "@/components/features/letter";
import { Gallery } from "@/components/features/gallery";
import { Timeline } from "@/components/features/timeline";
import { Ending } from "@/components/features/ending";

const sampleLetterContent = `Hey Mikasa,

Let me tell you a beautiful story of a beautiful Girl that made my life heaven.

It was a winter day (oct 18'24) and around 5 PM I got a text from her (we were texting each other for like 3-4 days) and the text says let's meet and when I saw the text I was like now she will regret after seeing my face cause I am black and she is Milky white and soft (the softness I can't describe) and then we agreed over text that we'll meet at Pratap Path. That time I was with my friends and fortunately they went for the basketball match and I said I am coming you guys go. After that I saw a baby face with lots of happiness in her Eyes Short hairs, 5'3 coming towards me with smile that froze me instantly. To be Honest I was not in the zone for the next few moments I was just staring at her face and I was also nervous that what if she didn't like me what if she didn't like my face my body the imperfections I carry. But she accepted me and i was like really bro now you have a girlfriend (we was just friend), but I marked her as my girl. I am the man who think twice before doing anything *LITERALLY* anything even brushing my teeth I plan it 2-3 times but I didn't think even single time to assume her as my girlfriend.

I love Attack on Titan and The character I really want in my girlfriend was Mikasa and in her I found that and you will ask me how ??? So Mikasa was dumb at the starting of the anime Eren teaches her everything and she always obeys him but she was perfect like my Girlfriend. And she always helps Eren to achieve everything for them and at the end of the anime Eren was happy because she was the one who killed Eren because it was all Eren's Plan that he wants to die in her arm like I think (I know she will never do that even though she have to scarifies herself) but she is the only one that has the right to correct me if I am wrong, have the right to win against me in anything, I'll bet my entire saving and time to talk to her again and again. You know 1 fun fact I have crush on her even though she is my personal girlfriend and she didn't even talk to any boys. I love You If you are reading this then please remember I write this with a smile on my face by imagining you in every scene. She is not just my girlfriend she is my everything you know she corrects me she is the only person I said sorry to and she was the one who motivated me that I can crack MNC ( for you babuni MNC means Multi National company (TCS)), baby you are the reason I am here. Other wise I know myself I might got demotivated and killed myself. When I got rejected from many companies and not qualifying in their rounds it was you who motivated me taught me and make me feel good and helped me crack the job. The favorite memory of me with you is and always will when you grabbed my hand and walked me towards the auto like a mother (oct 19'24). I love how you didn't even hesitated before grabbing my right hand.

If my god helped me then sure with all you parents consent we'll go on a trip on my budget and the marriage is also a possibility baby.

JUST LISTEN TO ME I LOVE YOU NO MATTER WHAT. I Love you more than Virat Kohli, I love you more than Rohit Sharma, I love you more than Lionel Messi, I love you more than myself.

Don't cry everything is gonna be alright wo bolte hai Filmo ki trh life me bhi Happy Ending hota hai agr wo happy nhi hai to wo ending nhi hai".

Be with me and I'll not let you regret you decision.

With all my love,
Eren`;

// Memory Gallery - Production content
const memoryGalleryItems = [
  {
    src: "/memories/01-the-first-chat.jpg",
    alt: "The First Chat",
    date: "13 Oct '24",
    title: "The First Chat",
    caption: "It all began with a simple text. I thought I'd prank her by pretending to be a junior—I never imagined that conversation would change my life.",
  },
  {
    src: "/memories/02-pyaari-ladki.jpeg",
    alt: "Pyaari Ladki",
    date: "14 Oct '24",
    title: "Pyaari Ladki",
    caption: "Somewhere between our conversations, your name disappeared. To me, you simply became my \"Pyaari Ladki.\"",
  },
  {
    src: "/memories/03-the-wait.jpeg",
    alt: "The Wait",
    date: "15 Oct '24",
    title: "The Wait",
    caption: "I was suspended from the hostel, and all I wanted was to meet you. But for a little while longer, all I could do was wait.",
  },
  {
    src: "/memories/04-the-first-meeting.jpg",
    alt: "The First Meeting",
    date: "18 Oct '24",
    title: "The First Meeting",
    caption: "I was nervous before I saw you. The moment our eyes met, nothing felt the same anymore.",
  },
  {
    src: "/memories/05-the-first-unexpected-trip.jpeg",
    alt: "The First Unexpected Trip",
    date: "19 Oct '24",
    title: "The First Unexpected Trip",
    caption: "It had only been one day since we met in person when you called and said, \"I'm waiting... can you please come?\" There was only one answer I could give.",
  },
];

// Timeline - Placeholder for production content
const timelineItems = [
  {
    year: "Oct 18, 2024",
    title: "First Meeting",
    description: "The day everything changed. A winter evening at Pratap Path, where two souls connected.",
  },
  {
    year: "Oct 19, 2024",
    title: "A Simple Gesture",
    description: "You grabbed my hand and walked me to the auto. That moment stays with me forever.",
  },
  {
    year: "The Journey",
    title: "Growing Together",
    description: "Through rejections and challenges, you stood by me. You believed when I couldn't.",
  },
  {
    year: "Today",
    title: "Still Smiling",
    description: "Writing this with a smile, imagining you reading every word. You are my everything.",
  },
];

export default function HomePage() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [hasReadLetter, setHasReadLetter] = useState(false);

  const handleCloseLetterAndContinue = () => {
    setIsLetterOpen(false);
    setHasReadLetter(true); // Mark letter as read - envelope will never return
  };

  return (
    <PageWrapper>
      <Hero 
        onStartReading={() => setIsLetterOpen(true)} 
        hasReadLetter={hasReadLetter}
      />
      <Letter 
        content={sampleLetterContent} 
        isOpen={isLetterOpen}
        onClose={handleCloseLetterAndContinue}
      />
      <Gallery items={memoryGalleryItems} />
      <Timeline items={timelineItems} />
      <Ending 
        heading="This is our story. And it's far from over."
        subheading="With love"
      />
    </PageWrapper>
  );
}

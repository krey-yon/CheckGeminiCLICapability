"use client";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { AuroraText } from "@/components/ui/aurora-text";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { OrbitingCircles } from "@/components/ui/orbiting-circles";
import { TweetCard } from "@/components/ui/tweet-card";
import { GridPattern } from "@/components/ui/grid-pattern";
import { BlurFade } from "@/components/ui/blur-fade";
import { AnimatedList } from "@/components/ui/animated-list";
import { Dock, DockIcon } from "@/components/ui/dock";
import { Globe } from "@/components/ui/globe";
import { AnimatedCircularProgressBar } from "@/components/ui/animated-circular-progress-bar";
import { FileTextIcon, StarIcon, RocketIcon, CheckIcon, HomeIcon, PencilIcon, MailIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const features = [
  {
    Icon: FileTextIcon,
    name: "Wide Variety of Cuisines",
    description: "From Italian to Mexican, we have it all.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-1",
    background: (
      <Image
        src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1780&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="cuisines"
        layout="fill"
        objectFit="cover"
        className="absolute -right-20 -top-20 opacity-20"
      />
    ),
  },
  {
    Icon: RocketIcon,
    name: "Lightning-Fast Delivery",
    description: "Your food, delivered in minutes.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    background: (
      <Image
        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1770&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="delivery"
        layout="fill"
        objectFit="cover"
        className="absolute -right-20 -top-20 opacity-20"
      />
    ),
  },
  {
    Icon: StarIcon,
    name: "Top-Rated Restaurants",
    description: "We partner with the best restaurants in your city.",
    href: "#",
    cta: "Learn more",
    className: "col-span-3 lg:col-span-2",
    background: (
      <Image
        src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="restaurants"
        layout="fill"
        objectFit="cover"
        className="absolute -right-20 -top-20 opacity-20"
      />
    ),
  },
  {
    Icon: CheckIcon,
    name: "Easy Ordering",
    description: "Order your favorite food in just a few clicks.",
    className: "col-span-3 lg:col-span-1",
    href: "#",
    cta: "Learn more",
    background: (
      <Image
        src="https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="ordering"
        layout="fill"
        objectFit="cover"
        className="absolute -right-20 -top-20 opacity-20"
      />
    ),
  },
];

export default function Home() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => (prev + 10) % 110);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-black">
      <GridPattern className="[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]" />
      <div className="text-center z-10">
        <BlurFade delay={0.25} inView>
          <AuroraText className="text-6xl font-bold tracking-tighter md:text-7xl lg:text-9xl text-white">
            Delicious Food, Delivered Fast
          </AuroraText>
        </BlurFade>
        <BlurFade delay={0.5} inView>
          <p className="mt-4 text-lg text-gray-400">
            Your favorite meals, just a click away.
          </p>
        </BlurFade>
        <BlurFade delay={0.75} inView>
          <div className="mt-8 text-white">
            <ShimmerButton className="text-white">Order Now</ShimmerButton>
          </div>
        </BlurFade>
      </div>
      <div className="w-full max-w-6xl px-4 py-12 z-10">
        <BentoGrid>
          {features.map((feature, idx) => (
            <BentoCard key={idx} {...feature} />
          ))}
        </BentoGrid>
      </div>
      <div className="relative flex h-[500px] w-full flex-col items-center justify-center overflow-hidden rounded-lg bg-black z-10">
        <OrbitingCircles
          className="h-[30px] w-[30px] border-none bg-transparent"
          duration={20}
          radius={80}
        >
          <p className="text-4xl">🥪</p>
          <p className="text-4xl"></p>
        </OrbitingCircles>
        <OrbitingCircles
          className="h-[50px] w-[50px] border-none bg-transparent"
          radius={190}
          duration={20}
          reverse
        >
          <p className="text-5xl"></p>
          <p className="text-5xl"></p>
        </OrbitingCircles>
      </div>
      <div className="w-full max-w-6xl px-4 py-12 z-10">
        <h2 className="text-3xl font-bold text-center mb-8 text-white">What our customers are saying</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <TweetCard id="1668408059125702661" />
          <TweetCard id="1678577280489234432" />
          <TweetCard id="1675849118445436929" />
        </div>
      </div>
      <div className="w-full max-w-6xl px-4 py-12 z-10">
        <h2 className="text-3xl font-bold text-center mb-8 text-white">Latest Updates</h2>
        <AnimatedList>
          <p className="text-white">New restaurant &quot;The Spicy Spoon&quot; added!</p>
          <p className="text-white">Enjoy 20% off on all Italian dishes this week.</p>
          <p className="text-white">Delivery services now available in downtown area.</p>
        </AnimatedList>
      </div>
      <div className="w-full max-w-6xl px-4 py-12 z-10 flex justify-around items-center">
        <AnimatedCircularProgressBar
          max={100}
          min={0}
          value={progress}
          gaugePrimaryColor="rgb(79 70 229)"
          gaugeSecondaryColor="rgba(0, 0, 0, 0.1)"
        />
        <Globe />
      </div>
      <div className="fixed bottom-4 z-50">
        <Dock>
          <DockIcon>
            <HomeIcon className="h-6 w-6" />
          </DockIcon>
          <DockIcon>
            <PencilIcon className="h-6 w-6" />
          </DockIcon>
          <DockIcon>
            <MailIcon className="h-6 w-6" />
          </DockIcon>
        </Dock>
      </div>
    </main>
  );
}
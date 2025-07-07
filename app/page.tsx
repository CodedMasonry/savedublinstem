import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="font-[family-name:var(--font-geist-sans)] bg-background">
      <main className="md:bg-gradient-to-tr from-background from-70% to-primary min-h-screen flex flex-col px-8 md:px-16 lg:px-32 space-y-8">
        <Header />
        <WhatHappened />
      </main>
      <Footer />
    </div>
  );
}

function Header() {
  return (
    <div className="pt-32">
      <h1 className="text-7xl md:text-8xl font-bold flex-col drop-shadow-md">
        <p className="text-accent">Save</p>
        <p className="text-secondary">Dublin</p>
        <p className="text-primary">STEM</p>
      </h1>
      <h2 className="font-medium text-2xl md:text-4xl drop-shadow-md">
        We Need Your Help To Save It
      </h2>
      <div className="grid mt-4 md:grid-cols-3 max-w-2xl gap-4">
        <Button size="lg" variant="default" className="md:text-xl">
          How To Help
          <ArrowRight className="size-6" />
        </Button>
        <Button size="lg" variant="outline" className="md:text-xl">
          What?
        </Button>
        <Button size="lg" variant="outline" className="md:text-xl">
          Why?
        </Button>
      </div>
      <p className="max-w-5xl mt-8">
        The district and school board has decided to cut Dublin's high school
        robotics team's space in half and removed all the equipment with no
        clear answer to if or we will ever get it back. Without further action,
        this has effectively crippled and possibly shut down a STEM program that
        has been building for 25 years. A program that has produced a robotics
        team that competed in the FIRST world championship in 2024 with teams
        from across the world. A program that has enabled scores of students to
        go on to be successful engineers at companies big and small. A program
        that has helped students find a team, a sport, and a home that they
        otherwise wouldn't have had. A program that has, up until now, shown how
        serious Dublin City Schools takes STEM and workforce readiness.
      </p>
      <div className="grid md:grid-cols-2 mt-8 text-center gap-8 md:gap-16">
        <div>
          <Image
            src="/images/empty1.jpg"
            alt=""
            width={720}
            height={720}
            className="aspect-video w-full rounded mb-2"
          />
          <p>Our shop... emptied</p>
        </div>
        <div>
          <Image
            src="/images/empty2.jpeg"
            alt=""
            width={720}
            height={720}
            className="aspect-video w-full rounded mb-2"
          />
          <p>Half the shop replaced with gator parking</p>
        </div>
      </div>
    </div>
  );
}

function WhatHappened() {
  return (
    <div>
      <h2 id="what" className="text-4xl font-semibold">
        How Did We Get Here?
      </h2>
      <p className="max-w-5xl my-6">
        How did we go from a world-class robotics program to this? How did we go
        from a program that ran STEM clubs for the girl scouts and
        underprivileged schools, designed and produced masks for teachers during
        the 2020 pandemic, inspired 100s of elementary to middle school students
        every year by hosting state and regional LEGO robotics competitions,
        trained future engineers with hands-on skills that impress colleges and
        employers, promoted equality and inclusivity within the team, the
        schools, and the STEM field, used advanced machining techniques that
        could impress the judges and teams at competitions across the country,
        created a engaging and meaningful experiences for up to 50 teammates
        every year... to an empty shop, the loss of our programming space, the
        loss of our storage space, the loss of our robot testing space, and the
        loss of 40% of the shop space? Here is the quick rundown of how this has
        played out...
      </p>
      <ul className="list-disc max-w-5xl space-y-2">
        <li>
          About two years ago we were told about potential plans for making a
          loading dock in the shop. Where a gator or golf cart could be parked.
        </li>
        <li>
          The old shed (put up by robotics boosters after being approved by the
          school) was taken down and we got storage space in the classroom that
          was not being used as a classroom due to leaks.
        </li>
        <li>
          Last year we were shown blueprint style plans for blocking off a big
          section of the shop to make a loading dock and parking area. But told
          the plans were still preliminary.
        </li>
        <li>
          We were told to clear out everything near the garage doors, so we
          moved the wood storage into the classroom that was being used as a
          storeroom. The new golf cart was then parked in that cleared area.
        </li>
        <li>
          End of this school year we were told they were going to need the
          classroom as a classroom, and that operations would get us a new
          storage shed. We were also told that operations felt some of the tools
          (table saw was the one specific tool mentioned) were unsafe and have
          to be replaced. We were told this was going to happen at some point
          this summer.
        </li>
        <li>
          The teachers got an email one day that the shop was being cleared out
          and by the time we arrived that day a lot of equipment was already
          being moved out. Over the course of two days most of the equipment in
          the shop was moved out. And chain link fencing divided the shop
          roughly 60/40.
        </li>
        <li>
          We had a meeting about what equipment we need that fits with the
          curriculum last week.
        </li>
        <li>
          There are no plans to recover the lost space and most of the
          conversations have been focused on trying to get the teachers to agree
          to only replacing some of the equipment at best.
        </li>
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-center pt-8 px-8">
      <p>
        SaveDublin<span className="text-primary">STEM</span>.org is brought to
        you by FRC Team 1014 Bad Robots and the{" "}
        <Link
          href="https://www.dublinroboticsboosters.org/"
          className="text-primary hover:underline"
        >
          Dublin Robotics Boosters
        </Link>
      </p>
    </footer>
  );
}

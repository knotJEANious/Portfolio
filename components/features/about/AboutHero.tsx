import { Section } from "@/components/common/Section";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function AboutHero() {
  return (
    <Section className="grid lg:grid-cols-2 gap-8 items-center">
      {/* Left side: image */}
      <div className="flex justify-center items-center">
        <Image
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Coding Environment"
          width={500}
          height={500}
          className="rounded-2xl shadow-2xl object-cover w-full max-w-[500px] aspect-square"
        />
      </div>

      {/* Right side: info */}
      <div className="flex flex-col justify-center space-y-6 items-center lg:items-start text-center lg:text-left">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-gradient">
          About Me
        </h1>
        <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          I'm a passionate developer driven by the challenge of creating efficient, scalable, and user-friendly web applications.
        </p>

        {/* Centered Download Resume button */}
        <div className="flex justify-center w-full">
          <Button size="lg" className="group" asChild>
            <Link href="/resume.pdf" download>
              <Download className="mr-2 h-4 w-4" />
              Download Resume
            </Link>
          </Button>
        </div>
      </div>
    </Section>
  );
}
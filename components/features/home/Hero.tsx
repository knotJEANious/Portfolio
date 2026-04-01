import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/common/Section";

export function Hero() {
  return (
    <Section className="grid lg:grid-cols-2 gap-8 items-center min-h-[calc(100vh-4rem)]">
      
      {/* Left side: info */}
      <div className="flex flex-col justify-center space-y-8 items-start">
        <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Hello, <br className="hidden md:inline" />
          I'm Karen!
        </h1>
        <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          IT Student | Aspiring Web Developer
         ,<br></br> Passionate about design and technology.
        </p>

        {/* About Me button aligned with text */}
        <Link href="/about">
          <Button size="lg" className="lg:w-auto">
            About Me
          </Button>
        </Link>
      </div>

      {/* Right side: circular image */}
      <div className="flex justify-center items-center">
        <Image
          src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Coding Environment"
          width={400}
          height={400}
          className="rounded-full shadow-2xl object-cover w-full max-w-[400px] aspect-square transform hover:scale-105 transition-transform duration-500"
        />
      </div>
    </Section>
  );
}
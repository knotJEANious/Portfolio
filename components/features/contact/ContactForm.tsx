"use client";

import { Section } from "@/components/common/Section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useForm, Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(5),
  message: z.string().min(10).max(500),
});

type FormData = z.infer<typeof formSchema>;

export function ContactHero() {
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  return (
    <Section className="flex justify-center items-center min-h-[calc(100vh-4rem)] bg-background">
      {/* Main Cart / Box */}
      <div className="bg-card py-12 px-8 flex flex-col lg:flex-row items-center gap-10 max-w-6xl w-full">
        
        {/* Left: Form */}
        <div className="flex-1 flex justify-center">
          <Card className="bg-white w-full max-w-md">
            <CardHeader>
              <CardTitle>Contact Me</CardTitle>
              <CardDescription>
                Fill out the form below to send me a message.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form
                action="https://formspree.io/f/xkopqrwz"
                method="POST"
                className="space-y-4"
              >
                <Controller
                  name="name"
                  control={form.control}
                  render={({ field }) => (
                    <Input {...field} name="name" placeholder="Name" />
                  )}
                />

                <Controller
                  name="email"
                  control={form.control}
                  render={({ field }) => (
                    <Input {...field} name="email" type="email" placeholder="Email" />
                  )}
                />

                <Controller
                  name="subject"
                  control={form.control}
                  render={({ field }) => (
                    <Input {...field} name="subject" placeholder="Subject" />
                  )}
                />

                <Controller
                  name="message"
                  control={form.control}
                  render={({ field }) => (
                    <Input {...field} name="message" placeholder="Message" />
                  )}
                />

                <Button
                  type="submit"
                  className="w-full mt-4 bg-[#324E66] text-white hover:bg-[#5F7B94] transition-colors duration-300"
                  size="lg"
                >
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Right: Text Info */}
        <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6">
          <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-card-foreground">
            Let's Work Together
          </h1>
          <p className="text-card-foreground md:text-lg lg:text-base xl:text-lg max-w-sm">
            Have a project in mind or just want to chat? Fill out the form or reach out directly. I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
        </div>

      </div>
    </Section>
  );
}
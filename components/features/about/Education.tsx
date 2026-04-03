"use client";

import { Section } from "@/components/common/Section";

export function Education() {
  const education = [
    {
      level: "College",
      school: "Cordova Public College",
      period: "S.Y. 2023 – ongoing",
    },
    {
      level: "High School",
      school: "Cordova Catholic Cooperative School",
      period: "S.Y. 2020 – 2023",
    },
    {
      level: "Elementary",
      school: "Cordova Central School",
      period: "S.Y. 2011 – 2017",
    },
  ];

  return (
    <Section className="space-y-12">
      <div className="space-y-4">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Educational Background
        </h2>
        <p className="text-muted-foreground md:text-lg/relaxed max-w-[700px]">
          My academic journey from elementary to college.
        </p>
      </div>

      <div className="relative border-l border-border ml-3 md:ml-6 space-y-8">
        {education.map((edu, index) => (
          <div key={index} className="ml-6 relative">
            <span className="absolute -left-[1.85rem] top-2 h-3 w-3 rounded-full border border-primary bg-background ring-4 ring-background" />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
              <h3 className="text-xl font-semibold">{edu.level}</h3>
              <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
                {edu.period}
              </span>
            </div>
            <p className="text-primary font-medium mb-2">{edu.school}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
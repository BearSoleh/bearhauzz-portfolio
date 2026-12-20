"use client";
import Image from "next/image";
import { FiPlay, FiPause } from "react-icons/fi";
import { useState } from "react";
import { TbBrandCSharp } from "react-icons/tb";
import { RiGeminiFill } from "react-icons/ri";
import {
  SiAngular, SiClaude, SiCloudflare, SiDocker, SiDotnet, SiFlutter, SiFramer,
  SiJavascript, SiLaravel, SiMysql, SiNextdotjs, SiPostgresql, SiReact,
  SiShopify, SiSupabase, SiTypescript, SiWordpress,
} from "react-icons/si";

// Codex artwork from @lobehub/icons-static-svg (MIT).
function CodexIcon() {
  return <Image src="/codex.svg" width={39} height={39} alt="" unoptimized />;
}

const skills = [
  { name: "React", Icon: SiReact, color: "#087ea4" },
  { name: "Codex", Icon: CodexIcon, color: "#3941ff" },
  { name: "Claude", Icon: SiClaude, color: "#d97757" },
  { name: "C#", Icon: TbBrandCSharp, color: "#69279c" },
  { name: ".NET", Icon: SiDotnet, color: "#512bd4" },
  { name: "Angular", Icon: SiAngular, color: "#d31449" },
  { name: "Google Gemini", Icon: RiGeminiFill, color: "#3977df" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178c6" },
  { name: "Supabase", Icon: SiSupabase, color: "#23996c" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
  { name: "Laravel", Icon: SiLaravel, color: "#ef4035" },
  { name: "Shopify", Icon: SiShopify, color: "#658d36" },
  { name: "WordPress", Icon: SiWordpress, color: "#21759b" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#171717" },
  { name: "Flutter", Icon: SiFlutter, color: "#078ac9" },
  { name: "MySQL", Icon: SiMysql, color: "#00758f" },
  { name: "Docker", Icon: SiDocker, color: "#086dd7" },
  { name: "Cloudflare", Icon: SiCloudflare, color: "#eb7219" },
  { name: "Framer", Icon: SiFramer, color: "#171717" },
  { name: "JavaScript", Icon: SiJavascript, color: "#a58700" },
];
const skillGroups = [
  { title: "Programming", description: "C#, TypeScript, JavaScript, PHP, SQL, Python, HTML5, CSS3" },
  { title: "Frontend", description: "React, Angular, Next.js, Vite, Tailwind CSS, responsive design, Progressive Web Apps (PWA)" },
  { title: "Backend & databases", description: ".NET 10, ASP.NET Core, Entity Framework Core, Laravel, SQL Server, MySQL, PostgreSQL, Supabase" },
  { title: "APIs & AI", description: "Google Gemini API, REST APIs, Supabase Edge Functions, structured JSON responses, OpenAI Codex, Claude" },
  { title: "CMS, e-commerce & mobile", description: "Shopify Plus, Liquid, WordPress (Breakdance, Elementor), Framer, Wix, Flutter" },
  { title: "Testing & deployment", description: "Vitest, Playwright, Git, GitHub, Docker, SSH, Cloudflare Pages, Railway, Vercel" },
];
export function TechnologyStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <div
      className="tech-marquee"
      role="group"
      aria-label={skills.map(({ name }) => name).join(", ")}
    >
      <div
        className="tech-track"
        aria-hidden="true"
        style={{ animationPlayState: paused ? "paused" : undefined }}
      >
        {[0, 1, 2].map((copy) => (
          <div className="tech-group" key={copy}>
            {skills.map(({ name, Icon, color }) => (
                <div className="tech-tile" key={name} title={name}>
                  <Icon style={{ color }} />
                </div>
              ))}
          </div>
        ))}
      </div>
      <button
        className="motion-toggle"
        aria-label={
          paused ? "Play technology animation" : "Pause technology animation"
        }
        aria-pressed={paused}
        onClick={() => setPaused(!paused)}
      >
        {paused ? (<FiPlay className="inline-icon" aria-hidden="true" focusable="false" />) : (<FiPause className="inline-icon" aria-hidden="true" focusable="false" />)}
      </button>
    </div>
  );
}
export default function Skills() {
  return (
    <section id="skills" className="section section-soft">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Tech stack</span>
          <h2>Tools I build with.</h2>
          <p>Technologies I use for client websites, independent applications and academic projects.</p>
        </div>
        <dl className="skill-groups">
          {skillGroups.map(({ title, description }) => (
            <div className="skill-group" key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
        <p className="skills-support">I use Codex and Claude to edit, debug and test code. In BJBC, Gemini turns session data into bilingual updates.</p>
      </div>
    </section>
  );
}

import { useQuery } from "@tanstack/solid-query";
import { AiFillGithub, AiFillLinkedin, AiFillMail } from "solid-icons/ai";
import { createSignal, Index, onMount } from "solid-js";

import { orpcClient } from "#/orpc/client";

const roles = [
  "Full Stack Developer",
  "React Developer",
  "Vue Developer",
  "Node.js Developer",
  "Open Source Enthusiast",
];

export const HeroSection = () => {
  const query = useQuery(() => orpcClient.profile.get.queryOptions());

  const [currentRole, setCurrentRole] = createSignal("");
  const [currentIndex, setCurrentIndex] = createSignal(0);
  const [isDeleting, setIsDeleting] = createSignal(false);
  const [typingSpeed, setTypingSpeed] = createSignal(100);

  const socials = () =>
    [
      {
        label: "GitHub",
        href: query.data?.githubUrl ?? "",
        Icon: AiFillGithub,
      },
      {
        label: "LinkedIn",
        href: query.data?.linkedinUrl || "",
        Icon: AiFillLinkedin,
      },
      {
        label: "Email",
        href: `mailto:${query.data?.email}`,
        Icon: AiFillMail,
      },
    ] as const;

  const type = () => {
    const fullText = roles[currentIndex()];
    if (!fullText) return;

    if (!isDeleting()) {
      const nextText = fullText.slice(0, currentRole().length + 1);
      setCurrentRole(nextText);

      if (nextText === fullText) {
        setTypingSpeed(1800);
        setIsDeleting(true);
      } else {
        setTypingSpeed(100);
      }
    } else {
      const nextText = fullText.slice(0, currentRole().length - 1);
      setCurrentRole(nextText);

      if (nextText === "") {
        setIsDeleting(false);
        setCurrentIndex((currentIndex() + 1) % roles.length);
        setTypingSpeed(400);
      } else {
        setTypingSpeed(50);
      }
    }

    setTimeout(type, typingSpeed());
  };

  onMount(() => {
    type();
  });

  return (
    <section class="relative flex min-h-screen items-center overflow-hidden">
      {/* Background grid */}
      <div class="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] mask-[radial-gradient(ellipse_80%_80%_at_center,black,transparent)] bg-size-[48px_48px]" />

      {/* Glow blob */}
      <div class="bg-brand/10 pointer-events-none absolute top-1/4 left-1/2 size-150 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />

      <div class="relative mx-auto max-w-5xl px-6 py-32">
        {/* Badge */}
        <div class="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
          <span class="size-2 animate-pulse rounded-full bg-green-500" />
          {query.data?.tagline}
        </div>

        {/* Main heading */}
        <h1 class="text-5xl leading-tight font-bold text-zinc-900 sm:text-6xl lg:text-7xl dark:text-white">
          Hey, I'm
          <br />
          <span class="text-brand">{query.data?.fullName}</span>
        </h1>

        {/* Typing animation */}
        <div class="mt-4 flex h-10 items-center">
          <span class="text-xl font-medium text-zinc-600 sm:text-2xl dark:text-zinc-400">
            {currentRole()}
            <span class="text-brand animate-pulse">|</span>
          </span>
        </div>

        {/* Bio */}
        <p class="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg dark:text-zinc-400">
          {query.data?.bio}
        </p>

        {/* CTA buttons */}
        <div class="mt-10 flex flex-wrap gap-4">
          <a
            href="#projects"
            class="bg-brand hover:bg-brand-dark rounded-lg px-6 py-3 font-medium text-white transition-colors duration-200"
          >
            View Projects
          </a>

          <a
            href="#contact"
            class="rounded-lg border border-zinc-200 px-6 py-3 font-medium text-zinc-700 transition-colors duration-200 hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
          >
            Contact Me
          </a>
        </div>

        {/* Social links */}
        <div class="mt-10 flex items-center gap-4">
          <Index each={socials()}>
            {(social) => {
              const Icon = social().Icon;

              return (
                <a
                  href={social().href}
                  aria-label={social().label}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="rounded-lg p-2 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
                >
                  <Icon />
                </a>
              );
            }}
          </Index>
        </div>
      </div>
    </section>
  );
};

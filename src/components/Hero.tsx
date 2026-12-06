
import Link from "next/link";
import { ReactNode } from "react";

export function Hero({
  title,
  pra,
  page,
}: {
  title: string | ReactNode;
  pra: string | ReactNode;
  page: string;
}) {
  return (
    <div
      className="relative p-[var(--section-padding)] w-dvw h-dvh flex items-center justify-center text-white text-center flex-col bg-cover bg-no-repeat overflow-hidden"
      style={{
        backgroundImage:
          page === "home"
            ? "url(/home/hero.png)"
            : `url(/${page}/hero.png)`,
      }}
    >
      {/* Mobile Home Background */}
      {page === "home" && (
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat hidden max-[600px]:block"
          style={{
            backgroundImage: "url(/home/homePhone.png)",
          }}
        />
      )}

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, rgba(0, 0, 0, 0.20) 0%, rgba(0, 0, 0, 0.80) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 font-black text-[4rem] max-[1200px]:text-[6.5rem] max-w-[85%] max-[600px]:text-[4.5rem] max-[900px]:text-[5.5rem] leading-[110%]">
        {title}
      </div>

      <Link href="#first" className="relative z-10 text-[1.5rem] text-white">
        &darr;
      </Link>
    </div>
  );
}

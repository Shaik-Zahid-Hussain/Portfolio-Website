import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const profilePhoto = "/favicon.jpg";

const roles = [
  "Full Stack Developer",
  "Programmer",
  "Backend Developer",
  "Software Developer",
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const typingSpeed = isDeleting ? 50 : 90;
    const pauseAfterType = 900;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const nextText = current.slice(0, displayText.length + 1);
        setDisplayText(nextText);
        if (nextText === current) {
          setTimeout(() => setIsDeleting(true), pauseAfterType);
        }
      } else {
        const nextText = current.slice(0, displayText.length - 1);
        setDisplayText(nextText);
        if (nextText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex]);

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/ZahidHussain_SWE1.pdf";
    link.download = "ZahidHussain_SWE1.pdf";
    link.click();
  };

  return (
    <section id="home" className="bg-white text-slate-900">
      <div className="container mx-auto px-6 md:px-12 pt-28 pb-24">
        <div className="flex flex-col items-center text-center gap-6">
          <div className="h-28 w-28 md:h-32 md:w-32 rounded-full border-4 border-slate-200 bg-slate-100 shadow-[0_12px_30px_rgba(15,23,42,0.12)] overflow-hidden">
            <img
              src={profilePhoto}
              alt="Shaik Zahid Hussain"
              className="h-full w-full object-cover object-[center_20%]"
            />
          </div>

          <h1 className="text-3xl md:text-5xl font-['Space_Grotesk'] font-semibold tracking-wide text-slate-900">
            Shaik Zahid Hussain
          </h1>
          <p className="text-base md:text-lg text-slate-900 font-semibold">
            Hi 👋 I'm a
          </p>
          <p className="text-2xl md:text-3xl font-['Space_Grotesk'] font-semibold text-amber-500">
            {displayText}
            <span className="inline-block w-2 align-middle text-amber-500 animate-pulse">|</span>
          </p>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
            <Button
              onClick={handleDownloadResume}
              className="h-11 rounded-full bg-[#2f6fed] text-white px-6 font-semibold hover:brightness-95"
            >
              Download Resume
            </Button>
            <Button
              onClick={() => window.open("https://linkedin.com/in/shaik-zahidhussain", "_blank")}
              variant="outline"
              className="h-11 rounded-full border-slate-300 text-slate-900 px-6 font-semibold hover:bg-slate-100"
            >
              Hire me
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import PageMeta from "../components/PageMeta";
import { GoldButton, GhostButton } from "../components/ui-kit";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center" data-testid="notfound-page">
      <PageMeta title="Page not found — CA Ventures" description="The page you are looking for could not be found." />
      <span className="font-display text-[26vw] font-extrabold leading-none text-[#111A38] md:text-[16vw]">404</span>
      <h1 className="font-display -mt-8 text-3xl font-bold text-white md:-mt-16 md:text-5xl">This route doesn't exist.</h1>
      <p className="mt-4 max-w-md text-[#A0AABF]">The page may have moved or the link is broken. Let's get you back on course.</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <GoldButton to="/">Back home</GoldButton>
        <GhostButton to="/contact">Contact us</GhostButton>
      </div>
    </div>
  );
}

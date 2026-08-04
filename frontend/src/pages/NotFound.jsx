import PageMeta from "../components/PageMeta";
import { PrimaryButton, SecondaryButton } from "../components/ui-kit";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F5F8FC] px-5 text-center" data-testid="notfound-page">
      <PageMeta title="Page not found — CA Global Ventures" description="The page you are looking for could not be found." />
      <span className="font-display text-[24vw] font-bold leading-none text-[#E4E9F2] md:text-[14vw]">404</span>
      <h1 className="font-display -mt-6 text-3xl font-bold text-[#0A2540] md:-mt-12 md:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-[#5B6B84]">The page may have moved or the link is broken. Let's get you back on track.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <PrimaryButton to="/">Back home</PrimaryButton>
        <SecondaryButton to="/contact">Contact us</SecondaryButton>
      </div>
    </div>
  );
}

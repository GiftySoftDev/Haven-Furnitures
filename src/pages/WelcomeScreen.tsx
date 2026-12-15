// Import images
import logo from "../assets/logo/logo.webp";
import heroSofa from "../assets/furnitures/sofa_hero.webp";
import Button from "../components/ui/Button";
import { useNavigate } from "react-router-dom";

const WelcomeScreen = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/home");
  };
  return (
    <div className="flex min-h-dvh w-full items-center justify-center bg-neutral-200 sm:p-4">
      <main className="relative flex min-h-dvh w-full min-w-[320px] max-w-107.5 flex-col justify-between overflow-hidden bg-linear-to-b from-[#F2F2F2] to-[#B1B1B1] px-6 pb-6 md:pt-16 md:pb-10 text-center sm:min-h-211 sm:rounded-[40px] sm:shadow-xl">
        {/* Logo */}
        <div className="relative z-10 flex justify-center">
          <img
            src={logo}
            alt="Haven Furniture's Logo"
            width={272}
            height={181}
            fetchPriority="high"
            className="h-auto w-68 object-contain"
          />
        </div>

        {/* Hero Sofa & Lamp Image — centered first, using inline style for exact tweaking */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <img
            src={heroSofa}
            alt="Haven Furniture Sofa"
            fetchPriority="high"
            decoding="async"
            style={{
              width: "612px",
              height: "612px",
              transform: "translate(23%, 2%)",
            }}
            className="h-auto max-w-none object-contain"
          />
        </div>

        {/* Bottom CTA Button */}
        <div className="relative z-10 w-full">
          <Button onClick={handleGetStarted}>Get Started</Button>
        </div>
      </main>
    </div>
  );
};

export default WelcomeScreen;

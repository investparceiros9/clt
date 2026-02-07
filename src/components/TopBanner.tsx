import { AlertCircle } from "lucide-react";

const TopBanner = () => (
  <div className="bg-primary py-3 px-4">
    <div className="container flex items-center justify-center gap-3">
      <AlertCircle className="h-5 w-5 text-primary-foreground flex-shrink-0" />
      <p className="text-primary-foreground text-sm font-semibold tracking-wide">
        Oportunidade disponível para negativados!
      </p>
      <AlertCircle className="h-5 w-5 text-primary-foreground flex-shrink-0" />
    </div>
  </div>
);

export default TopBanner;

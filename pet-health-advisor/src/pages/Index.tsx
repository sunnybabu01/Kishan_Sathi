import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import animalsImg from "@/assets/animals-pair.jpg";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* INFO STRIP */}
      <section className="container-page mt-12">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center bg-card rounded-3xl p-8 md:p-14 shadow-card border border-border/60">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Why KisanSathi</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold leading-tight">
              Worried about your animal? <span className="text-primary">Get help now.</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed">
              Don't wait for symptoms to worsen. Our AI looks at the photo, considers the symptoms you've noticed, and suggests the most likely diseases along with first-aid steps you can take immediately.
            </p>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              From foot-and-mouth in cattle to coccidiosis in poultry — fast guidance whenever you need it, in your own language.
            </p>
            <Button asChild variant="hero" size="xl" className="mt-8">
              <Link to="/diagnosis">
                Diagnose Now <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="relative">
            <img
              src={animalsImg}
              alt="A healthy cow and goat standing together"
              loading="lazy"
              width={1024}
              height={800}
              className="rounded-2xl w-full object-cover aspect-[5/4]"
            />
            <div className="absolute -bottom-5 -left-5 bg-primary text-primary-foreground rounded-2xl px-5 py-4 shadow-cta hidden md:block">
              <div className="font-display text-3xl font-bold">12k+</div>
              <div className="text-xs uppercase tracking-wider opacity-90">Animals helped</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;

import Image from "next/image";
import { Truck, ShoppingBag, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";

const options = [
  { icon: ShoppingBag, label: "Takeout" },
  { icon: Truck, label: "Delivery" },
  { icon: UtensilsCrossed, label: "Dine In" },
];

export function OrderSection() {
  return (
    <section id="order" className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem]">
          <Image
            src="/order-bg.png"
            alt=""
            fill
            loading="lazy"
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-foreground/65" />
          <div className="relative flex flex-col items-center px-6 py-16 text-center lg:py-24">
            <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight text-background sm:text-4xl lg:text-5xl">
              Hungry? Order your favorites in just a few taps
            </h2>
            <p className="mt-4 max-w-lg text-pretty leading-relaxed text-background/80">
              Choose how you want to enjoy DG Kitchen. Fast, fresh, and ready
              when you are.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              {options.map((opt) => (
                <div
                  key={opt.label}
                  className="flex items-center gap-2 rounded-full bg-background/15 px-5 py-2.5 text-background backdrop-blur"
                >
                  <opt.icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{opt.label}</span>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              className="mt-8 rounded-full bg-primary px-8 text-primary-foreground hover:bg-primary/90"
            >
              <a href="#contact">Start Your Order</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

import { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  description: string;
  backgroundImage?: string;
};

export default function ServiceHero({
  icon: Icon,
  eyebrow,
  title,
  description,
  backgroundImage = "/images/hero-payment.jpg",
}: Props) {
  return (
    <section className="relative text-white py-20">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${backgroundImage}')` }}
      />
      <div className="absolute inset-0 bg-blue-900/50" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <Icon className="w-12 h-12" />
            <span className="text-blue-200 font-medium">{eyebrow}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">{title}</h1>
          <p className="text-xl text-blue-100">{description}</p>
        </div>
      </div>
    </section>
  );
}

import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

export default function InfoRightSocial() {
  return (
    <div className="text-white text-center lg:text-right">
      <p className="text-xl mb-4 font-bold">Follow us on</p>

      <div className="flex justify-center lg:justify-end gap-4">
        {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
          <div
            key={i}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white/90 text-[#2fa4c7] hover:bg-white transition cursor-pointer"
          >
            <Icon size={20} />
          </div>
        ))}
      </div>
    </div>
  );
}
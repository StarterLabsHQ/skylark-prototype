import { MapPin, Users, ClipboardList } from "lucide-react";

interface ActivationCardProps {
  image: string;
  title: string;
  location: string;
  tasks: number;
  reward: string;
  participants: number;
  featured?: boolean;
}

export default function ActivationCard({
  image,
  title,
  location,
  tasks,
  reward,
  participants,
  featured = false,
}: ActivationCardProps) {
  return (
    <div
      className={`group bg-white rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200 overflow-hidden cursor-pointer ${
        featured ? "border-2 border-gold" : "border border-warm-gray-dark"
      }`}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover rounded-t-xl group-hover:scale-105 transition-transform duration-300"
        />
        {featured && (
          <span className="absolute top-3 left-3 px-2.5 py-0.5 text-xs font-semibold bg-gold text-white rounded-full">
            Featured
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-navy leading-snug line-clamp-2">
          {title}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-text-secondary">
          <MapPin size={14} className="shrink-0" />
          {location}
        </p>

        {/* Bottom row */}
        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-3 text-sm text-text-muted">
            <span className="flex items-center gap-1">
              <ClipboardList size={14} />
              {tasks} tasks
            </span>
            <span className="flex items-center gap-1">
              <Users size={14} />
              {participants.toLocaleString()}
            </span>
          </div>
          <span className="px-2.5 py-0.5 text-xs font-medium bg-gold/15 text-gold-dark rounded-full">
            {reward}
          </span>
        </div>
      </div>
    </div>
  );
}

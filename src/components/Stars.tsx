import { IconStar } from './icons';

export default function Stars({
  rating = 5,
  className = '',
}: {
  rating?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex gap-0.5 ${className}`} aria-label={`${rating} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <IconStar
          key={i}
          className={`h-3.5 w-3.5 ${i < rating ? 'text-lume' : 'text-line'}`}
        />
      ))}
    </span>
  );
}

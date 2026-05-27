interface Props {
  value?: number;
  onChange?: (v: number) => void;
  readonly?: boolean;
}

export function StarRating({ value = 0, onChange, readonly }: Props) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          className={`text-sm ${star <= value ? 'text-amber-400' : 'text-gray-300 dark:text-gray-700'} ${!readonly ? 'hover:text-amber-400 transition-colors cursor-pointer' : 'cursor-default'}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

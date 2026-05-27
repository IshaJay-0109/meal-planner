interface Props {
  url: string;
  manualTitle?: string;
}

export function InstagramPreview({ url, manualTitle }: Props) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 px-3 py-2 rounded-lg border border-pink-200 dark:border-pink-900/50 hover:border-pink-400 transition-colors bg-pink-50 dark:bg-pink-950/20 group"
      style={{ maxWidth: 280 }}
    >
      <span className="text-xl flex-shrink-0">📸</span>
      <div className="min-w-0">
        <p className="text-xs font-medium text-pink-700 dark:text-pink-300 truncate group-hover:underline">
          {manualTitle || 'Instagram Recipe'}
        </p>
        <p className="text-xs text-pink-400 dark:text-pink-500 truncate">{url}</p>
      </div>
    </a>
  );
}

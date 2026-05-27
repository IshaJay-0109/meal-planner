import { useYouTubeOembed } from '../../hooks/useYouTubeOembed';

export function YouTubeThumbnail({ url }: { url: string }) {
  const { data, loading } = useYouTubeOembed(url);

  if (loading) {
    return (
      <div className="skeleton rounded-lg" style={{ width: 200, height: 113 }} />
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-red-400 transition-colors"
      style={{ width: 200, minWidth: 200 }}
    >
      {data?.thumbnailUrl ? (
        <img src={data.thumbnailUrl} alt={data.title} width={200} height={113} className="object-cover" style={{ height: 113 }} />
      ) : (
        <div className="bg-red-50 dark:bg-red-950/30 flex items-center justify-center" style={{ height: 113 }}>
          <span className="text-2xl">▶️</span>
        </div>
      )}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
        <span className="opacity-0 group-hover:opacity-100 transition-opacity text-2xl">▶</span>
      </div>
      {data?.title && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-1">
          <p className="text-white text-xs leading-tight line-clamp-2">{data.title}</p>
        </div>
      )}
    </a>
  );
}

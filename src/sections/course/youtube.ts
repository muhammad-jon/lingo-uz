/** YouTube havolasidan embed manzil. YouTube bo'lmasa null. */
export function getYoutubeEmbedUrl(value: string): string | null {
  const url = new URL(value);
  const host = url.hostname.replace(/^(www|m)\./, '');

  let id: string | null = null;
  if (host === 'youtu.be') id = url.pathname.slice(1);
  if (host === 'youtube.com') id = url.searchParams.get('v');

  if (!id || !/^[\w-]{11}$/.test(id)) return null;

  const start = parseInt(url.searchParams.get('t') ?? '', 10);

  return `https://www.youtube-nocookie.com/embed/${id}${start > 0 ? `?start=${start}` : ''}`;
}

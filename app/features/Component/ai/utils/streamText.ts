export interface StreamOptions {
  /**
   * Delay setiap karakter (ms)
   */
  speed?: number;

  /**
   * Langsung tampil tanpa animasi
   */
  instant?: boolean;

  /**
   * Abort streaming
   */
  signal?: AbortSignal;

  /**
   * Callback
   */
  onStart?: () => void;

  onChunk: (
    text: string
  ) => void;

  onProgress?: (
    current: number,
    total: number
  ) => void;

  onComplete?: () => void;

  onAbort?: () => void;
}

function sleep(
  ms: number
): Promise<void> {
  return new Promise((resolve) =>
    setTimeout(resolve, ms)
  );
}

export async function streamText(
  text: string,
  {
    speed = 12,
    instant = false,
    signal,
    onStart,
    onChunk,
    onProgress,
    onComplete,
    onAbort,
  }: StreamOptions
): Promise<void> {
  onStart?.();

  /**
   * Tidak perlu animasi
   */

  if (instant) {
    onChunk(text);

    onProgress?.(
      text.length,
      text.length
    );

    onComplete?.();

    return;
  }

  let output = "";

  const delay =
    Math.max(speed, 1);

  for (
    let index = 0;
    index < text.length;
    index++
  ) {
    if (signal?.aborted) {
      onAbort?.();

      return;
    }

    output += text[index];

    onChunk(output);

    onProgress?.(
      index + 1,
      text.length
    );

    await sleep(delay);
  }

  onComplete?.();
}
// Pure on purpose — no astro:* import — so plain vitest can load it.
//
// 1440 is the widest derivative the card requests; a smaller source would be
// upscaled or silently dropped from the srcset. 1.4–2.1 bounds what the 16:9 centre
// crop can take: at 1.4 it keeps ~79% of the height, at 2.1 ~85% of the width.
// PostCard and ProjectCard both read the box and widths below so their covers can't drift.
export const COVER_WIDTH = 1440;
export const COVER_HEIGHT = 810;
export const COVER_WIDTHS = [360, 720, 1080, 1440];

export function assertCover(
  field: { src: { width: number; height: number } | string },
  where: string,
): void {
  // image() passes a remote URL through as a bare string with no dimensions.
  if (typeof field.src === "string") {
    throw new Error(`${where}: cover.src must be a local file under src/assets/covers/, not ${field.src}.`);
  }
  const { width, height } = field.src;
  const ratio = width / height;
  // Positive form plus isFinite, so NaN or a missing dimension fails rather than
  // slipping past a comparison.
  const ok = Number.isFinite(width) && Number.isFinite(height);
  if (!(ok && width >= 1440 && height >= 720 && ratio >= 1.4 && ratio <= 2.1)) {
    throw new Error(
      `${where}: cover is ${width}x${height} (${ratio.toFixed(2)}:1); it must be at least 1440x720 with a width:height ratio between 1.4 and 2.1.`,
    );
  }
}

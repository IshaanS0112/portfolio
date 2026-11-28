import { avatarBody, avatarStyle } from "@/content/avatar";

/** Illustrated Ishaan with headphones. Animations pause when <html data-music="off">. */
export function Avatar({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 480"
      className={className}
      role="img"
      aria-label="Illustration of Ishaan wearing headphones, arms crossed"
      dangerouslySetInnerHTML={{ __html: `<style>${avatarStyle}</style>${avatarBody}` }}
    />
  );
}

import Image from 'next/image';

export function BrandMark() {
  return (
    <span className="relative block size-7 shrink-0 overflow-hidden bg-black">
      <Image
        src="/images/brand-avatar.png"
        alt=""
        fill
        sizes="28px"
        priority
        className="object-cover"
      />
    </span>
  );
}

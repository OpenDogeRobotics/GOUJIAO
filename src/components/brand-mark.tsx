import Image from 'next/image';

export function BrandMark() {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

  return (
    <span className="relative block size-7 shrink-0 overflow-hidden bg-black">
      <Image
        src={`${basePath}/images/brand-avatar.png`}
        alt=""
        fill
        sizes="28px"
        priority
        className="object-cover"
      />
    </span>
  );
}

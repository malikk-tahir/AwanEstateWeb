import Image from "next/image";

/** Full-width parallax image between About and Services (tp-solid-bg). */
export function ParallaxBand() {
  return (
    <div className="edge-gutter relative mb-[30px] min-h-[350px] overflow-hidden rounded-[20px] max-md:mx-3 md:min-h-[500px] lg:min-h-[600px] xl:min-h-[700px] 2xl:min-h-[930px]">
      <div data-fixed-bg className="absolute inset-x-0 top-0 h-full">
        <Image
          src="/solid-bg.webp"
          alt="Sunlit living room in a modern home"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}

import { galleryImages } from "@/lib/site";
export function GalleryGrid({ limit }: { limit?: number }) {
  const imgs = limit ? galleryImages.slice(0, limit) : galleryImages;
  return <div className="gallery-grid">{imgs.map((img, i) => <a key={img} href={`/gallery/${img}`} className="gallery-card"><img loading="lazy" src={`/gallery/${img}`} alt={`Dripped Auto Detailing Las Vegas gallery image ${i + 1}`} /><span>{i % 3 === 0 ? "Exterior" : i % 3 === 1 ? "Interior" : "Results"}</span></a>)}</div>
}

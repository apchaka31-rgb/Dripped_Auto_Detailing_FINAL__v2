import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
export const metadata: Metadata = { title: "Gallery", description: "View Dripped Auto Detailing gallery photos featuring exterior details, interiors, premium vehicles, ceramic coating prep, trucks, SUVs, and results in Las Vegas." };
export default function GalleryPage(){return <main className="page"><section className="page-hero"><p className="eyebrow">Gallery</p><h1>Real work from Dripped Auto Detailing</h1><p>Browse real vehicles detailed by Dripped Auto Detailing. Every image is part of the premium Las Vegas mobile detailing experience.</p></section><GalleryGrid /></main>}

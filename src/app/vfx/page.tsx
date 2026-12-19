import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VfxGallery } from "@/components/vfx-gallery";

export const metadata: Metadata = {
  title: "VFX library",
};

/**
 * A workbench for the effects in src/vfx: play each one, change its settings
 * and copy the call. Development only, like the TODO boxes: the published
 * site has no such page.
 */
export default function VfxPage() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <div className="wrap">
      <VfxGallery />
    </div>
  );
}

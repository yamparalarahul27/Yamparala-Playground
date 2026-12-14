import "server-only";
import { workAtlasArtifacts, type WorkAtlasImage } from "./work-atlas";
import { ED_RESTING, QA_VERIFY, HC_INSPECTOR } from "./entytle-frames";

/** Curated references to existing work, resolved on the server so the bio
 * only receives these six public previews, not the whole work atlas. */
export const bioWorkPreviews: Record<string, WorkAtlasImage[]> = {
  entytle: [
    { ...ED_RESTING, label: "Executive dashboard" },
    { ...QA_VERIFY, label: "Quote Agent" },
    { ...HC_INSPECTOR, label: "Health Check" },
  ],
  synclo: ["synclo-qms-ipad", "synclo-nms", "synclo-in-clinic"].flatMap((id) => {
    const artifact = workAtlasArtifacts.find((item) => item.id === id && item.ndaStatus === "Public");
    return artifact?.images[0] ? [{ ...artifact.images[0], label: artifact.title }] : [];
  }),
};

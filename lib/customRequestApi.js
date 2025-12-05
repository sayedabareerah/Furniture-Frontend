// customRequestApi.js
import api from "./api";

export const createCustomRequest = async (payload) => {
  try {
    // normalize images -> referenceImages array
    const normalized = {
      ...payload,
      referenceImages:
        payload.referenceImages ??
        payload.images ??
        (typeof payload.images === "string"
          ? payload.images.split(",").map((s) => s.trim()).filter(Boolean)
          : payload.referenceImages ?? []),
      // ensure furnitureType exists (backend expects furnitureType)
      furnitureType: payload.furnitureType || payload.typeOfFurniture || "Custom",
    };

    const { data } = await api.post("/custom-requests", normalized);
    return data.customRequest;
  } catch (err) {
    // log full error to browser console so you can inspect status & body
    console.error("createCustomRequest failed:", err?.response?.status, err?.response?.data, err?.message);
    throw err;
  }
};

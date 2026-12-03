
const IMGBB_API_KEY = "be5790f168e02d3c7d9e994b44681d81";
const ENDPOINT = "https://api.imgbb.com/1/upload";

export const uploadImage = async (file) => {

  const formData = new FormData();
  formData.append("image", file);

  try {
    const response = await fetch(`${ENDPOINT}?key=${IMGBB_API_KEY}`, {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!data.success) {
      throw new Error("Error al subir la imagen");
    }

    return data.data.url;
  } catch (error) {
    console.error("ImgBB error:", error);
    throw error;
  }
};

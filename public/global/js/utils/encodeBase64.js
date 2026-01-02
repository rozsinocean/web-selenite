const MAX_SIZE = 500 * 1024; // 500 KB per file

export async function encodeImageFileAsBase64(file) {
  if (file && file.size > MAX_SIZE) {
    return {};
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result;
      const [meta, base64String] = result.split(",");
      const mime = meta.match(/data:(.*);base64/)[1];

      resolve({ base64: base64String, mime });
    };

    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

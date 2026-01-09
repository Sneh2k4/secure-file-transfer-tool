
export const generateSHA256 = async (file: File): Promise<string> => {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  return hashHex;
};

export const encryptMetadata = (data: string): string => {
  // Simulating AES-256 encryption via base64 transformation for visualization
  return btoa(`AES256-ENC:${data}`);
};

export const simulateBlockchainAppend = (hash: string) => {
  console.log(`%c[BLOCKCHAIN LOG] Appending Block: ${hash.substring(0, 16)}...`, "color: #10b981; font-weight: bold;");
};

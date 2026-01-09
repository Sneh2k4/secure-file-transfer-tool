
export interface FileLog {
  id: string;
  name: string;
  size: number;
  timestamp: string;
  hash: string;
  status: 'Encrypted' | 'Verified' | 'Transferred';
  sender: string;
  receiver: string;
  shareLink?: string;
  passwordProtected?: boolean;
}

export interface SecurityStatus {
  sslActive: boolean;
  encryptionLevel: string;
  integrityCheck: boolean;
}

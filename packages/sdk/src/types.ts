export type EncryptionMode = 'none' | 'field' | 'document';

export interface StorageAdapter {
  create(p: { collection: string; encryptedDoc: Uint8Array; meta?: any }): Promise<string>;
  get(p: { collection: string; id: string }): Promise<Uint8Array | null>;
  update(p: { collection: string; id: string; encryptedDoc: Uint8Array }): Promise<void>;
  delete(p: { collection: string; id: string }): Promise<void>;
  query(p: { collection: string; filter?: any; orderBy?: any; limit?: number }): Promise<Uint8Array[]>;
}

export interface SafeAPIConfig {
  storage: StorageAdapter;
  cloud?: { endpoint: string; apiKey: string; projectId: string };
  crypto?: { mode: 'client'; keystore?: 'indexeddb' | 'memory' };
  defaults?: { encryption: EncryptionMode; audit?: boolean; shareable?: boolean };
}

export interface KeyPair {
  publicKeyArmored: string;
  privateKeyArmored: string;
}

/** A consent decision stored in the cloud consent history. */
export interface ConsentRecord {
  subjectId: string;
  type: string;
  granted: boolean;
  method?: string;
  ts: number;
  sig: string;
  projectId: string;
}

/** Body of POST /v1/consent: the fields a client supplies for a new consent record. */
export interface ConsentRecordInput {
  subjectId: string;
  type: string;
  granted: boolean;
  method?: string;
}

/** Response of POST /v1/consent. */
export interface ConsentRecordReceipt {
  id: string;
  sig: string;
}


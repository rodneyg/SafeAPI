import type { CloudClient } from '../cloud/client';
import type { ConsentRecord, ConsentRecordInput, ConsentRecordReceipt } from '../types';

export class ConsentCore {
  constructor(private cloud?: CloudClient) {}
  /** Record a consent decision. Returns null when no cloud client is configured. */
  async record(input: ConsentRecordInput): Promise<ConsentRecordReceipt | null> {
    if (!this.cloud) return null;
    const body: ConsentRecordInput = {
      subjectId: input.subjectId,
      type: input.type,
      granted: input.granted,
      ...(input.method !== undefined ? { method: input.method } : {}),
    };
    return this.cloud.post<ConsentRecordReceipt>('/v1/consent', body);
  }
  async history(subjectId: string): Promise<ConsentRecord[]> {
    if (!this.cloud) return [];
    return this.cloud.get(`/v1/consent/${encodeURIComponent(subjectId)}`);
  }
}

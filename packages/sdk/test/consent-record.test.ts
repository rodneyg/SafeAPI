import { describe, expect, it, vi } from 'vitest';
import type { ConsentRecord, ConsentRecordInput } from '../src';
import { ConsentCore } from '../src/core/Consent';

describe('ConsentRecord', () => {
  it('describes the fields returned in consent history', () => {
    const record: ConsentRecord = {
      subjectId: 'subject-1',
      type: 'analytics',
      granted: true,
      method: 'settings',
      ts: 1_700_000_000_000,
      sig: 'signature',
      projectId: 'project-1',
    };

    expect(record.granted).toBe(true);
  });
});

describe('ConsentCore.record', () => {
  it('posts the typed request body the consent endpoint reads', async () => {
    const post = vi.fn().mockResolvedValue({ id: 'rec-1', sig: 'SIGN_PLACEHOLDER' });
    const core = new ConsentCore({ post } as any);
    const input: ConsentRecordInput = { subjectId: 'subject-1', type: 'marketing', granted: false, method: 'api' };

    const receipt = await core.record(input);

    expect(post).toHaveBeenCalledWith('/v1/consent', input);
    expect(receipt).toEqual({ id: 'rec-1', sig: 'SIGN_PLACEHOLDER' });
  });

  it('omits method when it is not given', async () => {
    const post = vi.fn().mockResolvedValue({ id: 'rec-2', sig: 's' });
    const core = new ConsentCore({ post } as any);

    await core.record({ subjectId: 'subject-2', type: 'analytics', granted: true });

    expect(post).toHaveBeenCalledWith('/v1/consent', { subjectId: 'subject-2', type: 'analytics', granted: true });
  });

  it('returns null without a cloud client', async () => {
    expect(await new ConsentCore().record({ subjectId: 's', type: 't', granted: true })).toBeNull();
  });
});

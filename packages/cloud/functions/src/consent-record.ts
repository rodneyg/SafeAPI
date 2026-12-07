/**
 * A consent decision as stored in Firestore at consent/{subjectId}/records/{id}
 * and returned by GET /v1/consent/{subjectId}.
 *
 * Keep this in sync with ConsentRecord in packages/sdk/src/types.ts, which is
 * the client-side view of the same record.
 */
export interface ConsentRecord {
  /** Data subject the decision belongs to. */
  subjectId: string;
  /** Consent purpose or category, for example "marketing". */
  type: string;
  /** True when consent was granted, false when it was withdrawn or refused. */
  granted: boolean;
  /** How consent was collected, for example "checkbox" or "api". */
  method?: string;
  /** Server time the record was written, in milliseconds since the epoch. */
  ts: number;
  /** Signature over the record (currently a placeholder until signing ships). */
  sig: string;
  /** Project that wrote the record. */
  projectId: string;
}

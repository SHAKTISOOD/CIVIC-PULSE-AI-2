/**
 * Deterministic in-memory FakeGeminiGateway for fast, offline unit and
 * integration tests. Never makes real network calls or consumes quota.
 *
 * Supports success, HTTP/SDK error, safety-block, timeout, and fail-N-then-succeed
 * scenarios so every failure branch in `server/gemini.ts` is covered deterministically.
 */
import type { GeminiGateway, SdkPart } from '../../server/gemini.ts';
import type { TRIAGE_RESPONSE_SCHEMA } from '../../server/prompts.ts';

export interface RecordedGatewayCall {
  model: string;
  parts: SdkPart[];
  systemInstruction: string;
  useLowThinking: boolean;
}

export type FakeGatewayStep =
  | { type: 'ok'; text: string }
  | { type: 'blocked'; blockReason?: string }
  | { type: 'error'; message: string; status?: number };

export class FakeGeminiGateway implements GeminiGateway {
  public readonly calls: RecordedGatewayCall[] = [];
  private readonly steps: FakeGatewayStep[];

  constructor(steps: FakeGatewayStep[]) {
    this.steps = [...steps];
  }

  static safetyBlock(blockReason = 'SAFETY'): FakeGeminiGateway {
    return new FakeGeminiGateway([{ type: 'blocked', blockReason }]);
  }

  static timeout(message = 'ETIMEDOUT upstream request timed out'): FakeGeminiGateway {
    return new FakeGeminiGateway([{ type: 'error', message, status: 504 }]);
  }

  static failNThenSucceed(
    failures: number,
    errorStep: { message: string; status?: number },
    successText: string
  ): FakeGeminiGateway {
    const steps: FakeGatewayStep[] = [];
    for (let i = 0; i < failures; i++) {
      steps.push({ type: 'error', message: errorStep.message, status: errorStep.status });
    }
    steps.push({ type: 'ok', text: successText });
    return new FakeGeminiGateway(steps);
  }

  async generateContent(params: {
    model: string;
    parts: SdkPart[];
    systemInstruction: string;
    responseSchema: typeof TRIAGE_RESPONSE_SCHEMA;
    useLowThinking: boolean;
  }): Promise<{ text?: string; blocked?: boolean; blockReason?: string }> {
    this.calls.push({
      model: params.model,
      parts: params.parts,
      systemInstruction: params.systemInstruction,
      useLowThinking: params.useLowThinking,
    });

    const step = this.steps.length > 1 ? this.steps.shift()! : this.steps[0];
    if (!step) {
      throw Object.assign(new Error('No fake step configured'), { status: 500 });
    }
    if (step.type === 'blocked') {
      return { text: '', blocked: true, blockReason: step.blockReason ?? 'SAFETY' };
    }
    if (step.type === 'error') {
      const err = new Error(step.message) as Error & { status?: number };
      err.status = step.status ?? 500;
      throw err;
    }
    return { text: step.text, blocked: false };
  }
}

export const noopSleep = async (): Promise<void> => {
  // Intentional no-op so retry/backoff tests run in < 1ms
};

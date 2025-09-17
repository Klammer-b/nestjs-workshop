export abstract class AbstractListener {
  abstract handle(payload: unknown): void;
}

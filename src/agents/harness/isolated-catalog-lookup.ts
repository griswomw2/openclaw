export class IsolatedCatalogLookupUnavailableError extends Error {
  constructor(readonly reason: "declined" | "runtime-unavailable") {
    super(reason);
  }
}

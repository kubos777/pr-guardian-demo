/**
 * Shared types.
 * BUG: type leak — using `any` violates CONTRIBUTING.md ("Never use any").
 */

// BUG (Type Leak): `any` disables all type checking on the return value.
export const getData = (): any => {
  return { whatever: true };
};

// BUG (Type Leak): `any` in a public function parameter.
export function processPayload(payload: any): any {
  return payload.data;
}

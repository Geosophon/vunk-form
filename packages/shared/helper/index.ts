export {}

export const createDefaultSlots = <T>(o: T | T[]) => {
  return {
    default: Array.isArray(o) ? o : [
      o,
    ],
  }
}
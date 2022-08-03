export interface ManagerInfo<I> {
  source: I,
  key: (string|number)[],
  nextKey: (string|number)[]
  prop: string,
}


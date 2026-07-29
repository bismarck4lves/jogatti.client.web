import { Dispatch, SetStateAction, useState } from "react";

export interface UseNamedStateResult<T> {
  data: T;
  set: Dispatch<SetStateAction<T>>;
}

export function useNamedState<T>(initialState: T | (() => T)): UseNamedStateResult<T> {
  const [data, set] = useState<T>(initialState);
  return { data, set };
}

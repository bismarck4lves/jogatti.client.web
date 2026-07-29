const groupKeys = {
  all: ["groups"] as const,
  lists: () => [...groupKeys.all, "list"] as const,
  details: () => [...groupKeys.all, "detail"] as const,
  detail: (id: string) => [...groupKeys.details(), id] as const,
  byCode: (code: string) => [...groupKeys.all, "by-code", code] as const,
};

export default groupKeys;

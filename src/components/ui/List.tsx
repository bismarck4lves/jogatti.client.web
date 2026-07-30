import React from "react";

interface Props<T> {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor: (item: T) => string;
  emptyCase?: React.ReactNode;
  isLoading?: boolean;
  loadingCase?: React.ReactNode;
}

export default function List<T>({ data, renderItem, keyExtractor, emptyCase, isLoading, loadingCase }: Props<T>) {
  if (isLoading) return <>{loadingCase}</>;
  if (data.length === 0) return <>{emptyCase}</>;

  return (
    <>
      {data.map((item, index) => (
        <React.Fragment key={keyExtractor(item)}>{renderItem(item, index)}</React.Fragment>
      ))}
    </>
  );
}

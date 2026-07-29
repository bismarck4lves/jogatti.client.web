import { Box, Skeleton } from "@mui/material";

interface Props {
  amount: number;
  itemHeight: number;
  itemWidth?: number | string;
}

export default function ListSkeleton({ amount, itemHeight, itemWidth = "100%" }: Props) {
  return (
    <>
      {Array.from({ length: amount }).map((_, i) => (
        <Box key={i} sx={{ mb: 1.5 }}>
          <Skeleton variant="rounded" width={itemWidth} height={itemHeight} />
        </Box>
      ))}
    </>
  );
}

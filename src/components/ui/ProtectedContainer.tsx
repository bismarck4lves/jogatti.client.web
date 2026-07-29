import MainContainer from "components/ui/MainContainer";
import BottomNav from "components/ui/BottomNav";

interface ProtectedContainerProps {
  children: React.ReactNode;
  backgroundColor?: string;
  footer?: boolean;
  bottomNav?: boolean;
  layout?: "scroll" | "fixed";
}

export default function ProtectedContainer({
  children,
  backgroundColor,
  footer,
  bottomNav,
  layout,
}: ProtectedContainerProps) {
  return (
    <MainContainer backgroundColor={backgroundColor} footer={footer ?? bottomNav} layout={layout}>
      {children}
      {bottomNav && <BottomNav />}
    </MainContainer>
  );
}

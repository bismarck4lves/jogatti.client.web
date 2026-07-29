import { HashRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline, GlobalStyles } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import theme from "theme";
import Router from "routes";
import { ConfirmActionProvider } from "components/Shared/ConfirmAction";
import { GlobalLoadingProvider } from "components/Shared/GlobalLoading";

const DEFAULT_REFETCH_INTERVAL = 3 * 60 * 1000; // 3min

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: DEFAULT_REFETCH_INTERVAL,
      refetchInterval: DEFAULT_REFETCH_INTERVAL,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <GlobalStyles styles={{ "html, body, #root": { overflowX: "hidden", maxWidth: "100vw" } }} />
          <GlobalLoadingProvider>
            <ConfirmActionProvider>
              <Router />
            </ConfirmActionProvider>
          </GlobalLoadingProvider>
        </ThemeProvider>
      </HashRouter>
    </QueryClientProvider>
  );
}

export default App;

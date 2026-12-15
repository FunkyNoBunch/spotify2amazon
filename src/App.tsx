import { Toaster } from "sonner";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Datenschutz from "./pages/Datenschutz";
import History from "./pages/History";
import Home from "./pages/Home";
import Impressum from "./pages/Impressum";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <ErrorBoundary>
      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "#0a0e1a",
            border: "1px solid #1a2040",
            color: "#e8f4f8",
            fontFamily: "Rajdhani, sans-serif",
          },
        }}
      />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/history" component={History} />
        <Route path="/impressum" component={Impressum} />
        <Route path="/datenschutz" component={Datenschutz} />
        <Route component={NotFound} />
      </Switch>
    </ErrorBoundary>
  );
}

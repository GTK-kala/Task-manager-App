import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        <Toaster
          position="bottom-center"
          toastOptions={{
            className:
              "!rounded-2xl !bg-surface !text-ink !shadow-lg !text-sm !font-semibold",
            duration: 2100,
          }}
        />
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;

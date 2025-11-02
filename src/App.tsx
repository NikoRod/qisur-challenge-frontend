import { AppRouter } from "./routes/AppRouter";
import { Toaster } from "react-hot-toast";

function App() {
return (
    <>
      <AppRouter />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#fff",
            color: "#333",
          },
          success: {
            style: {
              background: "#5E4AE3",
              color: "#fff",
            },
          },
          error: {
            style: {
              background: "#E53E3E",
              color: "#fff",
            },
          },
        }}
      />
    </>
  );}

export default App;

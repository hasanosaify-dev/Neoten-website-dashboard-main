import ReactDOM from "react-dom/client";

import "react-toastify/dist/ReactToastify.css";
import "./index.css";

import { Provider } from "react-redux";
import { store } from "./store/index.ts";
import { ToastContainer } from "react-toastify";
import App from "./App.tsx";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <App />
    <ToastContainer
      style={{
        right: "0",
      }}
      theme="colored"
    />
  </Provider>
);

// eslint-disable-next-line no-unused-vars
import { BrowserRouter, createStaticHandler } from "react-router-dom";
import AuthProvider from "./components/AuthProvider.jsx";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import createStore from "./store/create.js";
import { Provider } from "react-redux";

const store = createStore();
console.log("store", store.getState());

store.subscribe(() => {
  console.log("Updated Store:", store.getState());
});

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Provider store={store}>
      <AuthProvider>
        <App />
      </AuthProvider>
    </Provider>
  </BrowserRouter>
);

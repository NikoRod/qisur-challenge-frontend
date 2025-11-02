import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react";
import { AppReducer } from "./AppReducer";
import { initialState, type AppState } from "../types/appState";
import type { Action } from "./AppActions";
import { persistenceService } from "../services/persistenceService";
import { mockProducts, mockCategories } from "../services/mockData";

type AppContextType = {
  state: AppState;
  dispatch: React.Dispatch<Action>;
};

const AppStateContext = createContext<AppContextType | undefined>(undefined);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(AppReducer, initialState);

  // Load products and categories from persistence or mock
  useEffect(() => {
    const savedProducts = persistenceService.loadProducts();
    const savedCategories = persistenceService.loadCategories();

    // Load products: persisted or mock
    if (savedProducts.length > 0) {
      dispatch({ type: "SET_PRODUCTS", payload: savedProducts });
    } else {
      dispatch({ type: "SET_PRODUCTS", payload: mockProducts });
    }

    // Load categories: persisted or mock
    if (savedCategories.length > 0) {
      dispatch({ type: "SET_CATEGORIES", payload: savedCategories });
    } else {
      dispatch({ type: "SET_CATEGORIES", payload: mockCategories });
    }
  }, []);

  return (
    <AppStateContext.Provider value={{ state, dispatch }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) throw new Error("useAppState must be used within an AppStateProvider");
  return context;
}

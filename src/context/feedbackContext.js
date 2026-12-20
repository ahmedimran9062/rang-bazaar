import { createContext } from "react";

// The context object lives here; the provider is in FeedbackProvider.jsx and the hook in hooks/useFeedback.js
export const FeedbackContext = createContext(null);

import { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FeedbackContext } from "../../context/feedbackContext";
import Icon from "../Icon/Icon";
import Modal from "../Modal/Modal";
import ConfirmContent from "./ConfirmContent";
import styles from "./Toast.module.css";

const ICONS = { success: "check", error: "alert", info: "info" };
const DURATION = { success: 3200, info: 3600, error: 5200 };

// Wrap the app once. Gives every page toasts ("Saved!") and confirm dialogs ("Delete this?").
export default function FeedbackProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);
  const nextId = useRef(1);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback(
    (type, message) => {
      const id = nextId.current++;
      // keep at most 3 on screen
      setToasts((prev) => [...prev.slice(-2), { id, type, message }]);
      setTimeout(() => dismiss(id), DURATION[type]);
    },
    [dismiss],
  );

  const toast = useMemo(
    () => ({
      success: (message) => show("success", message),
      error: (message) => show("error", message),
      info: (message) => show("info", message),
    }),
    [show],
  );

  const confirm = useCallback(
    (options = {}) =>
      new Promise((resolve) => {
        setConfirmState({ options, resolve });
      }),
    [],
  );

  const answer = useCallback((value) => {
    setConfirmState((current) => {
      current?.resolve(value);
      return null;
    });
  }, []);

  const value = useMemo(() => ({ toast, confirm }), [toast, confirm]);

  return (
    <FeedbackContext.Provider value={value}>
      {children}

      <div className={styles.region} aria-live="polite" aria-atomic="false">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              layout
              className={`${styles.toast} ${styles[t.type]}`}
              role={t.type === "error" ? "alert" : "status"}
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.14 } }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className={styles.icon}>
                <Icon name={ICONS[t.type]} size={18} />
              </span>
              <span className={styles.message}>{t.message}</span>
              <button
                type="button"
                className={styles.close}
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss message"
              >
                <Icon name="close" size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Modal
        open={Boolean(confirmState)}
        onClose={() => answer(false)}
        labelledBy="confirm-title"
      >
        {confirmState && (
          <ConfirmContent options={confirmState.options} onAnswer={answer} />
        )}
      </Modal>
    </FeedbackContext.Provider>
  );
}

import { createContext, useCallback, useContext, useRef, useState } from 'react';

const ToastContext = createContext(() => {});

/** Short message at the bottom of the screen: const say = useToast(); say('Saved'). */
export const useToast = () => useContext(ToastContext);

export function ToastProvider({ children }) {
  const [text, setText] = useState('');
  const [show, setShow] = useState(false);
  const timer = useRef();
  const say = useCallback(message => {
    setText(message);
    setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 2800);
  }, []);
  return (
    <ToastContext.Provider value={say}>
      {children}
      <div className={show ? 'toast show' : 'toast'} role="status" aria-live="polite">{text}</div>
    </ToastContext.Provider>
  );
}

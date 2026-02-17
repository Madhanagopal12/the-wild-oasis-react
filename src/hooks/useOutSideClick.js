import { useEffect, useRef } from "react";

export function useOutSideClick(handler, listenUp = true) {
  const ref = useRef();

  useEffect(
    function () {
      function handleClick(e) {
        if (ref.current && !ref.current.contains(e.target)) {
          handler();
        }
      }

      document.addEventListener("click", handleClick, listenUp);

      return () => document.removeEventListener("click", handleClick, listenUp);
    },
    [handler, listenUp],
  );

  return ref;
}

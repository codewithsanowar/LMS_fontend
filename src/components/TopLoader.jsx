
import { useRef, useEffect } from "react";
import LoadingBar from "react-top-loading-bar";
import { useLocation } from "react-router-dom";

const TopLoader = () => {
  const ref = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const timer = setTimeout(() => {
      ref.current?.continuousStart();

      const completeTimer = setTimeout(() => {
        ref.current?.complete();
      }, 400);

      return () => clearTimeout(completeTimer);
    }, 0);

    return () => clearTimeout(timer);
  }, [location.pathname, location.search]);

  return (
    <LoadingBar
      color="#FF0000"
      height={3}
      shadow
      ref={ref}
    />
  );
};

export default TopLoader;

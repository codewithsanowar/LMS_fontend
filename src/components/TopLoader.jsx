
import React, { useRef, useEffect } from "react";
import LoadingBar from "react-top-loading-bar";
import { useLocation } from "react-router-dom";

const TopLoader = () => {
  const ref = useRef(null);
  const location = useLocation();

  useEffect(() => {
    ref.current?.continuousStart();

    const timer = setTimeout(() => {
      ref.current?.complete();
    }, 500);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <LoadingBar
      color="#FF0000"
      height={3}
      shadow={true}
      ref={ref}
    />
  );
};

export default TopLoader;

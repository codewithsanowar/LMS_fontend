
import { useEffect } from "react";

const SITE_NAME = "CodeWithSanowar";

const usePageTitle = (pageName = "Home") => {
  useEffect(() => {
    document.title = `${pageName} | ${SITE_NAME}`;
  }, [pageName]);
};

export default usePageTitle;

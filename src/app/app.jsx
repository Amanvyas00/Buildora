import Footer from "@/components/Footer/Footer";
import Header from "@/components/Header/Header";
// import { useState, useEffect } from "react";
// import { usePathname } from "next/navigation";
// import Loader from "../components/Loader/Loader";

export default function app({ children }) {
  // const [loading, setLoading] = useState(false);
  // const pathname = usePathname();

//   useEffect(() => {
//     // show loader when path changes
//     setLoading(true);
//     const timeout = setTimeout(() => setLoading(false), 800);
//     return () => clearTimeout(timeout);
//   }, [pathname]);

  return (
    <>
      {/* {loading && <Loader />} */}
      <Header/>
      {children}
      <Footer />
    </>
  );
}

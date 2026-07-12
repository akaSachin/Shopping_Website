import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const WishlistContext = createContext();

function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState(() => {
    const data = localStorage.getItem("wishlist");
    return data ? JSON.parse(data) : [];
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addWishlist = (product) => {
    const exist = wishlist.find((item) => item.id === product.id);

    if (exist) {
      toast.info("Already in Wishlist");
      return;
    }

    setWishlist([...wishlist, product]);
    toast.success("Added to Wishlist");
  };

  const removeWishlist = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
    toast.error("Removed from Wishlist");
  };

  const clearWishlist = () => {
    setWishlist([]);
    toast.info("Wishlist Cleared");
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addWishlist,
        removeWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export default WishlistProvider;
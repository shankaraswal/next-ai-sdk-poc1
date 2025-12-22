"use client";

import { createContext, useState } from "react";

interface CartContextType {
    item: number;
    setItem: (it: number) => void;
}

export const CartContext = createContext<CartContextType>({
    item: 0,
    setItem: () => { }
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    const [item, setItem] = useState(0);

    console.log(item);

    return (
        <CartContext.Provider value={{ item, setItem }}>
            {children}
        </CartContext.Provider>
    );
};

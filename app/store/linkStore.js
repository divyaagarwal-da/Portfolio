import { create } from "zustand";
import { persist } from "zustand/middleware";

const useLinkStore = create(
    persist(
        (set) => ({
            link: "",
            setLink: (data) =>set({link: data}),
            removeLink: () =>set({link: ""})
        }),
        {
            name: "link-storage",
        }
    )
)

export {useLinkStore}
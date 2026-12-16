import { cache } from "react";
import { cookies } from "next/headers";

export const LANGUAGE_COOKIE_NAME = "triton_event_lang";

export const getServerLanguage = cache(
  async (fallback: "en" | "pt-BR" = "en"): Promise<"en" | "pt-BR"> => {
    const cookieStore = await cookies();
    const value = cookieStore.get(LANGUAGE_COOKIE_NAME)?.value;

    if (value === "pt-BR" || value === "en") {
      return value;
    }

    return fallback;
  },
);

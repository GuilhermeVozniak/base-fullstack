import { useTranslations } from "next-intl"
import { useMemo } from "react"
import { z } from "zod"

export function useAuthSchemas() {
  const t = useTranslations("auth")

  return useMemo(() => {
    const credentials = {
      email: z
        .string()
        .min(1, t("emailRequired"))
        .pipe(z.email(t("emailInvalid"))),
      password: z.string().min(1, t("passwordRequired")).min(8, t("passwordMin")),
    }

    return {
      loginSchema: z.object(credentials),
      registerSchema: z.object({ name: z.string().min(1, t("nameRequired")), ...credentials }),
    }
  }, [t])
}

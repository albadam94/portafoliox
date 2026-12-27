"use client";
import { NextUIProvider } from "@nextui-org/react";
import { NextIntlClientProvider } from "next-intl";
import CaseTransitionProvider from "./case-study/CaseTransition";

export default function Providers({ children, messages, locale }) {
  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <NextUIProvider>
        <CaseTransitionProvider>{children}</CaseTransitionProvider>
      </NextUIProvider>
    </NextIntlClientProvider>
  );
}
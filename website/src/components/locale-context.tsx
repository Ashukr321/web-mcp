"use client";

import { createContext, useContext } from "react";
import { strings, type Locale } from "@/lib/i18n";

export const LocaleContext = createContext<Locale>("en");

export const useStrings = () => strings[useContext(LocaleContext)];

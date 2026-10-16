'use client';
import { createContext, ReactNode, useContext } from 'react';
import { defaultLanguage, LanguageId } from './data';
import commonUa, { CommonT } from './translation/app/common/ua';

type ILanguageContext = { lang: LanguageId; t: CommonT };

const languageContext = createContext<ILanguageContext>({
  lang: defaultLanguage,
  t: commonUa,
});

export const useLanguage = () => useContext(languageContext);

export default function LanguageProvider(
  props: Readonly<ILanguageContext & { children: ReactNode }>
) {
  return (
    <languageContext.Provider value={{ lang: props.lang, t: props.t }}>
      {props.children}
    </languageContext.Provider>
  );
}

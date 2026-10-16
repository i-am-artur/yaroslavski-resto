'use client';
import { useEffect } from 'react';

// The root layout can't read the `[slug]` param, so keep <html lang> in sync here.
export default function HtmlLang({ lang }: Readonly<{ lang: string }>) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return null;
}

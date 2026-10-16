'use client';
import { ImgHTMLAttributes } from 'react';
import { useLanguage } from '../../languages/LanguageContext';

export default function Logo(props: ImgHTMLAttributes<HTMLImageElement>) {
  const { lang, t } = useLanguage();

  return (
    <img
      src={`${process.env.basePath}/assets/site/${lang === 'ua' ? 'logo.png' : 'logoEng.png'}`}
      alt={t.logoAlt}
      {...props}
    />
  );
}

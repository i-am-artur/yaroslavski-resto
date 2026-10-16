'use client';
import { Fragment, Suspense, useState } from 'react';
import { css } from '../../../styled-system/css';
import { languages } from '../data';
import { useLanguage } from '../LanguageContext';
import LanguageList from './languageList/LanguageList';

export default function LanguageSelect() {
  const [openLanguageList, setOpenLanguageList] = useState(false);
  const { lang, t } = useLanguage();

  return (
    <Fragment>
      <select
        aria-label={t.aria.languageSelect}
        value={lang}
        onChange={() => null}
        className={css({
          marginLeft: 8,
          width: 'fit-content',
          padding: 4,
        })}
        onClick={(e) => {
          e.preventDefault();
          e.currentTarget.blur();
          window.focus();
          setOpenLanguageList(true);
        }}
      >
        {languages.map((language) => (
          <option key={language.id} value={language.id}>
            {language.id.toUpperCase()}
          </option>
        ))}
      </select>
      {/* Mount only while open: Modal pushes a history entry and listens to popstate. */}
      {openLanguageList && (
        <Suspense>
          <LanguageList
            open={openLanguageList}
            onClose={() => setOpenLanguageList(false)}
          />
        </Suspense>
      )}
    </Fragment>
  );
}

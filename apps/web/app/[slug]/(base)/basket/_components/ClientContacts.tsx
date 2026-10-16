'use client';
import { css } from '../../../../../styled-system/css';
import { ClientContactsType } from './ClientPage';
import NextLink from 'next/link';
import { useLanguage } from '../../../../../src/languages/LanguageContext';

const inputStyle = css({
  display: 'flex',
  flexDirection: 'column',
});
const requiredStyle = css({
  color: '#f24343',
});

export default function ClientContacts({
  newClientContacts,
  onChange,
  contactError,
}: {
  newClientContacts: ClientContactsType;
  onChange: (newClientContacts: ClientContactsType) => void;
  contactError: {
    name: boolean;
    address: boolean;
    phone: boolean;
    email: boolean;
    acceptConditions: boolean;
  };
}) {
  const { lang, t } = useLanguage();

  return (
    <div
      className={css({
        marginTop: 'box.v',
        display: 'flex',
        flexDirection: 'column',
        rowGap: 'item.v',
      })}
    >
      <label className={inputStyle}>
        <span>
          {t.contacts.name} <span className={requiredStyle}>*</span>:
        </span>
        <input
          type='text'
          value={newClientContacts.name}
          onChange={(e) => onChange({ ...newClientContacts, name: e.target.value })}
        />
        {contactError.name && (
          <span className={requiredStyle}>{t.contacts.fieldRequired}</span>
        )}
      </label>
      <label className={inputStyle}>
        <span>
          {t.contacts.address} <span className={requiredStyle}>*</span>:
        </span>
        <input
          type='text'
          value={newClientContacts.address}
          onChange={(e) => onChange({ ...newClientContacts, address: e.target.value })}
        />
        {contactError.address && (
          <span className={requiredStyle}>{t.contacts.fieldRequired}</span>
        )}
      </label>
      <label className={inputStyle}>
        <span>
          {t.contacts.phone} <span className={requiredStyle}>*</span>:
        </span>
        <input
          type='text'
          value={newClientContacts.phone}
          onChange={(e) => onChange({ ...newClientContacts, phone: e.target.value })}
        />
        {contactError.phone && (
          <span className={requiredStyle}>{t.contacts.fieldRequired}</span>
        )}
      </label>
      <label className={inputStyle}>
        <span>
          {t.contacts.email} <span className={requiredStyle}>*</span>:
        </span>
        <input
          type='text'
          value={newClientContacts.email}
          onChange={(e) => onChange({ ...newClientContacts, email: e.target.value })}
        />
        {contactError.email && (
          <span className={requiredStyle}>{t.contacts.fieldRequired}</span>
        )}
      </label>
      <label className={inputStyle}>
        {t.contacts.comment}:
        <textarea
          rows={3}
          value={newClientContacts.comment}
          onChange={(e) => onChange({ ...newClientContacts, comment: e.target.value })}
          // className={css}
        />
      </label>
      <p>{t.contacts.cashOnDelivery}</p>
      <p>{t.contacts.deliveryPrice}</p>
      <p>
        {t.contacts.personalData}{' '}
        <NextLink href={`/${lang}/privacyPolicy`} className={css({ color: 'blue' })}>
          {t.contacts.privacyPolicyLink}
        </NextLink>
        .
      </p>
      <div>
        <label
          // htmlFor='accept-conditions'
          className={css({
            display: 'flex',
            // flexDirection: 'column',
            alignItems: 'center',
            columnGap: 'unit.h',
          })}
        >
          <input
            // id='accept-conditions'
            type='checkbox'
            required
            className={css({ transform: 'scale(1.5)' })}
            onChange={(e) => {
              onChange({ ...newClientContacts, acceptConditions: e.target.checked });
            }}
          />{' '}
          <span>
            {t.contacts.acceptTerms} <span className={css({ color: 'red' })}>*</span>
          </span>{' '}
        </label>
        {contactError.acceptConditions && (
          <span className={requiredStyle}>{t.contacts.required}</span>
        )}
      </div>
    </div>
  );
}

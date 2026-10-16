'use client';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { css } from '../../../../styled-system/css';
import { lsSaveLanguage } from '../../../localStorage/language';
import CloseIconButton from '../../../ui/buttons/CloseIconButton';
import Arrows from '../../../ui/icons/Arrows';
import Modal from '../../../ui/modals/Modal';
import { languages } from '../../data';
import { useLanguage } from '../../LanguageContext';
import './index.css';

export default function LanguageList(props: { open: boolean; onClose?: () => void }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { lang, t } = useLanguage();

  return (
    <Modal open={props.open} onClose={props.onClose}>
      <div
        className={css({
          height: '30%',
          right: 0,
          left: 0,
          bottom: 0,
          padding: 'radius.xl',
          backgroundColor: 'white',
          borderTopLeftRadius: 'xl',
          borderTopRightRadius: 'xl',
          position: 'absolute',
          zIndex: 15,
          animation: 'from-bottom-animate .3s linear',
        })}
      >
        <fieldset
          className={css({
            display: 'flex',
            flexDirection: 'column',
            rowGap: 'box.v',
            border: 'none',
            fontSize: '1.3rem',
            fontWeight: 'bold',
          })}
        >
          <legend
            className={css({
              marginBottom: 'box.v',
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            })}
          >
            {t.chooseLanguage}
            <CloseIconButton onClick={props.onClose} />
          </legend>

          {languages.map((language) => {
            return (
              <label
                key={language.id}
                className={css({
                  display: 'flex',
                  fontSize: 'inherit',
                })}
              >
                <input
                  type='radio'
                  name='language'
                  value={language.id}
                  checked={language.id === lang}
                  onChange={() => {
                    const pathNameSplit = pathname.split('/');
                    pathNameSplit[1] = language.id;
                    const query = searchParams.toString();

                    lsSaveLanguage(language.id);
                    props.onClose?.();
                    router.push(`${pathNameSplit.join('/')}${query ? `?${query}` : ''}`);
                  }}
                  className={css({ visibility: 'hidden', height: 0 })}
                />{' '}
                <span
                  className={css({
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: language.id === lang ? 'bold' : 'normal',
                  })}
                >
                  {language.fullName} <Arrows />
                </span>
              </label>
            );
          })}
        </fieldset>
      </div>
    </Modal>
  );
}

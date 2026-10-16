import PrivacyPolicyEn from './_components/PrivacyPolicyEn';
import PrivacyPolicyUa from './_components/PrivacyPolicyUa';
import './privacyPolicy.css';

export default async function PrivacyPolicy(
  props: Readonly<{
    params: Promise<{ slug: string }>;
  }>
) {
  const lang = (await props.params).slug;

  return <main>{lang === 'en' ? <PrivacyPolicyEn /> : <PrivacyPolicyUa />}</main>;
}

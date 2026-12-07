import PrivacyPolicyEn from './_components/PrivacyPolicyEn';
import PrivacyPolicyUa from './_components/PrivacyPolicyUa';
import './privacyPolicy.css';

export default async function PrivacyPolicy(
  props: Readonly<{
    params: Promise<{ slug: string }>;
  }>
) {
  const lang = (await props.params).slug;

  // No Spanish legal text yet: `es` shows the English policy.
  return <main>{lang === 'ua' ? <PrivacyPolicyUa /> : <PrivacyPolicyEn />}</main>;
}

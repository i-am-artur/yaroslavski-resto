import { defaultFont } from '@repo/shared/src/styles/js/vars/font';
import StyledComponentsRegistry from '@repo/shared/src/styles/StyledComponents/registry';
import AppContext from '../src/app/context/AppContext';
import './globals.css';

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='uk' className={defaultFont.className}>
      <body>
        <StyledComponentsRegistry>
          <AppContext>{children}</AppContext>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}

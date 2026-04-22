import { Authenticator, translations } from '@aws-amplify/ui-react';
import { I18n } from 'aws-amplify/utils';
import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/AppLayout';
import { Home } from './pages/Home';

I18n.putVocabularies(translations);
I18n.setLanguage('ja');

export function App() {
  return (
    <Authenticator hideSignUp>
      {({ signOut, user }) => (
        <AppLayout user={user} onSignOut={signOut}>
          <Routes>
            <Route path="/" element={<Home />} />
          </Routes>
        </AppLayout>
      )}
    </Authenticator>
  );
}

import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';

import busImage from '~/assets/img/bus_image.jpg';
import { CredentialForm } from '~/components/auth';
import { Screen } from '~/components/blocks/Screen';
import loginData from '~/data/login.json';
import { credentialError, findLoginUser, toSessionUser } from '~/services/auth';
import { saveSession } from '~/services/session';
import { setSession } from '~/store/auth';
import { EScreens } from '~/types/ENavigation';

// TODO: remove — temporary test prefill from login.json.
const testLogin = loginData.users.find(user => user.email);

export default function LoginScreen() {
  const router = useRouter();
  const dispatch = useDispatch();

  const handleLogin = (identifier: string, password: string) => {
    const missing = credentialError(identifier, password);

    if (missing) {
      return missing;
    }

    const user = findLoginUser(identifier, password);

    if (!user) {
      return 'Incorrect email, phone, or password.';
    }

    const session = toSessionUser(user);
    dispatch(setSession(session));
    void saveSession(session);
    router.replace('/(tabs)/assignments');

    return null;
  };

  return (
    <Screen title="Login" headerImage={busImage}>
      <CredentialForm
        heading="Welcome!"
        subtitle="Login to access your account"
        submitLabel="Login"
        showForgot
        initialIdentifier={testLogin?.email ?? undefined}
        initialPassword={testLogin?.password}
        onSubmit={handleLogin}
        footerPrompt="Don't have an account?"
        footerAction="Sign up"
        footerHref={EScreens.SignUp}
      />
    </Screen>
  );
}

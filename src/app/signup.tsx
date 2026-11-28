import busImage from '~/assets/img/bus_image.jpg';
import { CredentialForm } from '~/components/auth';
import { Screen } from '~/components/blocks/Screen';
import { EScreens } from '~/types/ENavigation';

export default function SignUpScreen() {
  return (
    <Screen title="Sign up" showBack headerImage={busImage}>
      <CredentialForm
        heading="Welcome!"
        subtitle="Sign up to get started"
        submitLabel="Sign up"
        onSubmit={() => 'Sign up is not ready yet.'}
        footerPrompt="Already have an account?"
        footerAction="Log in"
        footerHref={EScreens.Login}
      />
    </Screen>
  );
}

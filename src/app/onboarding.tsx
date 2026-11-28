import { useRouter } from 'expo-router';
import { useDispatch } from 'react-redux';

import { Screen } from '~/components/blocks/Screen';
import { OnboardingIntro } from '~/components/onboarding';
import { saveOnboardingCompleted } from '~/services/session';
import { setOnboardingCompleted } from '~/store/auth';
import { EScreens } from '~/types/ENavigation';

export default function OnboardingScreen() {
  const router = useRouter();
  const dispatch = useDispatch();

  const handleContinue = () => {
    dispatch(setOnboardingCompleted(true));
    void saveOnboardingCompleted();
    router.replace(EScreens.Login);
  };

  return (
    <Screen title="Welcome">
      <OnboardingIntro onContinue={handleContinue} />
    </Screen>
  );
}

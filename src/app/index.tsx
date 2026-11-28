import { Redirect } from 'expo-router';
import { useSelector } from 'react-redux';

import { selectOnboardingCompleted, selectSession } from '~/store/auth';
import { EScreens } from '~/types/ENavigation';

export default function Index() {
  const onboardingCompleted = useSelector(selectOnboardingCompleted);
  const session = useSelector(selectSession);

  if (!onboardingCompleted) {
    return <Redirect href={EScreens.Onboarding} />;
  }

  if (!session) {
    return <Redirect href={EScreens.Login} />;
  }

  return <Redirect href="/(tabs)/assignments" />;
}

import { useCallback, useState } from 'react';
import type { ComponentType } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { useFocusEffect, useRouter } from 'expo-router';

import {
  AppleIcon,
  FacebookIcon,
  GoogleIcon,
} from '~/assets/svg/auth/SocialIcons';
import { Button } from '~/components/ui/Button';
import { IconButton } from '~/components/ui/IconButton';
import { Text } from '~/components/ui/Text';
import { TextInput } from '~/components/ui/TextInput';
import { IS_IOS } from '~/constants/settings';
import { Colors, spacing } from '~/styles';
import { EScreens } from '~/types/ENavigation';

type SocialProvider = 'Google' | 'Apple' | 'Facebook';

type Props = {
  heading?: string;
  subtitle?: string;
  submitLabel: string;
  showForgot?: boolean;
  initialIdentifier?: string;
  initialPassword?: string;
  onSubmit: (identifier: string, password: string) => string | null;
  footerPrompt: string;
  footerAction: string;
  footerHref: EScreens.Login | EScreens.SignUp;
};

const SOCIAL_PROVIDERS: SocialProvider[] = IS_IOS
  ? ['Google', 'Apple', 'Facebook']
  : ['Google', 'Facebook'];

const SOCIAL_ICONS: Record<SocialProvider, ComponentType<{ size?: number }>> = {
  Google: GoogleIcon,
  Apple: AppleIcon,
  Facebook: FacebookIcon,
};

export const CredentialForm = ({
  heading,
  subtitle,
  submitLabel,
  showForgot = false,
  initialIdentifier = '',
  initialPassword = '',
  onSubmit,
  footerPrompt,
  footerAction,
  footerHref,
}: Props) => {
  const router = useRouter();
  const [identifier, setIdentifier] = useState(initialIdentifier);
  const [password, setPassword] = useState(initialPassword);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      setError(null);
    }, []),
  );

  const handleSubmit = () => {
    setError(onSubmit(identifier, password));
  };

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      {heading || subtitle ? (
        <View style={styles.intro}>
          {heading ? (
            <Text variant="headlineMedium" weight="bold">
              {heading}
            </Text>
          ) : null}
          {subtitle ? (
            <Text variant="bodyMedium" style={styles.subtitle}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      ) : null}
      <TextInput
        label="Email or Phone"
        value={identifier}
        onChangeText={setIdentifier}
        autoCapitalize="none"
        autoCorrect={false}
        keyboardType="email-address"
      />
      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
      />
      {showForgot ? (
        <Button
          mode="text"
          compact
          buttonColor="transparent"
          textColor={Colors.blue600}
          style={styles.forgot}
          contentStyle={styles.forgotContent}
          labelStyle={styles.forgotLabel}
          onPress={() => setError('Forgot password is not available yet.')}
        >
          Forgot password?
        </Button>
      ) : null}
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button
        isFullSize
        style={showForgot ? undefined : styles.submitSpacing}
        onPress={handleSubmit}
      >
        {submitLabel}
      </Button>

      <View style={styles.divider}>
        <View style={styles.line} />
        <Text style={styles.or}>or</Text>
        <View style={styles.line} />
      </View>

      <View style={styles.socialRow}>
        {SOCIAL_PROVIDERS.map(provider => {
          const Icon = SOCIAL_ICONS[provider];

          return (
            <IconButton
              key={provider}
              accessibilityLabel={provider}
              size={52}
              backgroundColor={Colors.white}
              borderRadius={12}
              style={styles.socialButton}
              onPress={() =>
                setError(`${provider} sign-in is not available yet.`)
              }
              Icon={<Icon size={26} />}
            />
          );
        })}
      </View>

      <Text style={styles.footer}>
        {footerPrompt}{' '}
        <Text
          weight="bold"
          style={styles.footerAction}
          onPress={() => router.push(footerHref)}
        >
          {footerAction}
        </Text>
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: spacing(4),
    paddingTop: spacing(4),
    paddingBottom: spacing(6),
    gap: spacing(3),
  },
  intro: {
    gap: spacing(1),
  },
  subtitle: {
    color: Colors.grey600,
  },
  error: {
    color: Colors.red600,
  },
  forgot: {
    alignSelf: 'flex-start',
    minWidth: 0,
  },
  forgotContent: {
    height: 40,
  },
  forgotLabel: {
    marginVertical: 0,
    lineHeight: 22,
  },
  submitSpacing: {
    marginTop: spacing(2),
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(2),
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.grey300,
  },
  or: {
    color: Colors.grey500,
  },
  socialRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing(4),
  },
  socialButton: {
    borderWidth: 1,
    borderColor: Colors.grey300,
  },
  footer: {
    textAlign: 'center',
    color: Colors.grey700,
  },
  footerAction: {
    color: Colors.blue600,
  },
});

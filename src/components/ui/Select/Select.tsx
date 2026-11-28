import { useMemo, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';

import { Icon, Menu, TextInput as PaperTextInput } from 'react-native-paper';

import { Text } from '~/components/ui/Text';
import { TextInput } from '~/components/ui/TextInput';
import { FORM_FIELD, FORM_FIELD_MENU_THEME } from '~/constants/formField';

import { styles } from './styles';

export type SelectOption<T extends string | number> = {
  label: string;
  value: T;
};

export type SelectProps<T extends string | number> = {
  label?: string;
  options: SelectOption<T>[];
  value: T | null;
  onChange: (value: T) => void;
  searchPlaceholder?: string;
  emptyText?: string;
};

const MENU_WIDTH_RATIO = 0.9;
const FLOATING_LABEL_VALUE = '\u200B';

export function Select<T extends string | number>({
  label,
  options,
  value,
  onChange,
  searchPlaceholder = 'Search',
  emptyText = 'No results',
}: SelectProps<T>) {
  const [visible, setVisible] = useState(false);
  const [anchorWidth, setAnchorWidth] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const menuWidth =
    anchorWidth > 0 ? Math.round(anchorWidth * MENU_WIDTH_RATIO) : undefined;

  const normalizedSearchQuery = useMemo(
    () => searchQuery.trim().toLowerCase(),
    [searchQuery],
  );

  const filteredOptions = useMemo(
    () =>
      normalizedSearchQuery
        ? options.filter(option =>
            option.label.toLowerCase().includes(normalizedSearchQuery),
          )
        : options,
    [normalizedSearchQuery, options],
  );

  const displayValue = useMemo(() => {
    const selectedOption = options.find(option => option.value === value);
    return selectedOption?.label ?? '';
  }, [options, value]);

  const hasSelection = Boolean(displayValue);
  const shouldFloatLabel = hasSelection || visible;

  const handleSetVisibleOn = () => {
    setVisible(true);
  };

  const handleSetVisibleOff = () => {
    setVisible(false);
    setSearchQuery('');
  };

  return (
    <View
      style={styles.container}
      onLayout={event => setAnchorWidth(event.nativeEvent.layout.width)}
    >
      <Menu
        visible={visible}
        onDismiss={handleSetVisibleOff}
        theme={FORM_FIELD_MENU_THEME}
        contentStyle={[
          styles.menuContent,
          menuWidth ? { width: menuWidth } : undefined,
        ]}
        anchor={
          <View style={styles.anchorWrapper}>
            <TextInput
              mode="outlined"
              label={label}
              value={shouldFloatLabel ? FLOATING_LABEL_VALUE : ''}
              editable={false}
              multiline={false}
              onPressIn={handleSetVisibleOn}
              right={
                <PaperTextInput.Icon
                  icon={visible ? 'chevron-up' : 'chevron-down'}
                  onPress={handleSetVisibleOn}
                  forceTextInputFocus={false}
                  accessibilityLabel="Open menu"
                  color={FORM_FIELD.label}
                />
              }
              outlineStyle={styles.outlineStyle}
              style={styles.input}
              contentStyle={
                hasSelection ? styles.inputContentWithValue : undefined
              }
            />

            {hasSelection ? (
              <View pointerEvents="none" style={styles.valueOverlay}>
                <Text
                  variant="bodyLarge"
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={styles.valueText}
                >
                  {displayValue}
                </Text>
              </View>
            ) : null}
          </View>
        }
      >
        <View
          style={[
            styles.menuInner,
            menuWidth ? { width: menuWidth } : undefined,
          ]}
        >
          <View style={styles.searchContainer}>
            <TextInput
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder={searchPlaceholder}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="search"
              left={
                <PaperTextInput.Icon
                  icon="magnify"
                  forceTextInputFocus={false}
                  color={FORM_FIELD.label}
                />
              }
            />
          </View>

          <ScrollView
            style={styles.menuScroll}
            bounces={false}
            keyboardShouldPersistTaps="handled"
          >
            {filteredOptions.length === 0 ? (
              <Text variant="bodyMedium" style={styles.emptyText}>
                {emptyText}
              </Text>
            ) : (
              filteredOptions.map(option => {
                const selected = value === option.value;

                return (
                  <Pressable
                    key={String(option.value)}
                    onPress={() => {
                      onChange(option.value);
                      setVisible(false);
                      setSearchQuery('');
                    }}
                    style={({ pressed }) => [
                      styles.menuItem,
                      pressed && styles.menuItemPressed,
                    ]}
                  >
                    <View style={styles.menuItemRow}>
                      <View style={styles.menuItemIconSlot}>
                        {selected ? (
                          <Icon
                            source="check"
                            size={24}
                            color={FORM_FIELD.menuText}
                          />
                        ) : null}
                      </View>
                      <Text
                        variant="bodyLarge"
                        numberOfLines={2}
                        style={styles.menuItemTitle}
                      >
                        {option.label}
                      </Text>
                    </View>
                  </Pressable>
                );
              })
            )}
          </ScrollView>
        </View>
      </Menu>
    </View>
  );
}

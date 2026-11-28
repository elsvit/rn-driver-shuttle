import Svg, { Path } from 'react-native-svg';

import type { BottomTabSvgProps } from '~/components/ui/BottomTab';

const strokeProps = {
  fill: 'none' as const,
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function TabSvg({
  width = 24,
  height = 24,
  color = '#000',
  paths,
}: BottomTabSvgProps & { paths: string[] }) {
  return (
    <Svg width={width} height={height} viewBox="0 0 24 24" fill="none">
      {paths.map(d => (
        <Path key={d} d={d} stroke={color} {...strokeProps} />
      ))}
    </Svg>
  );
}

export const AssignmentsIcon = (props: BottomTabSvgProps) => (
  <TabSvg
    {...props}
    paths={[
      'M8 6h12',
      'M8 12h12',
      'M8 18h12',
      'M4 6h.01',
      'M4 12h.01',
      'M4 18h.01',
    ]}
  />
);

export const TripIcon = (props: BottomTabSvgProps) => (
  <TabSvg
    {...props}
    paths={[
      'M4 16V8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5V16',
      'M4 12h16',
      'M7 16.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3',
      'M17 16.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3',
      'M7 9h3',
      'M14 9h3',
    ]}
  />
);

export const InboxIcon = (props: BottomTabSvgProps) => (
  <TabSvg {...props} paths={['M4 6h16v12H4z', 'M4 7l8 6 8-6']} />
);

export const MoreIcon = (props: BottomTabSvgProps) => (
  <TabSvg {...props} paths={['M5 7h14', 'M5 12h14', 'M5 17h14']} />
);

export const SettingsIcon = (props: BottomTabSvgProps) => (
  <TabSvg
    {...props}
    paths={[
      'M12 15a3 3 0 1 0 0-6a3 3 0 0 0 0 6',
      'M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3a1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5a1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8a1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9c.3.6.9 1 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1',
    ]}
  />
);

export const NotificationsIcon = (props: BottomTabSvgProps) => (
  <TabSvg
    {...props}
    paths={['M6 16V10a6 6 0 1 1 12 0v6l1.5 2h-15z', 'M10 19a2 2 0 0 0 4 0']}
  />
);

export const HelpCenterIcon = (props: BottomTabSvgProps) => (
  <TabSvg
    {...props}
    paths={[
      'M12 21h.01',
      'M9.5 9a2.5 2.5 0 1 1 4.2 1.8C12.8 11.6 12 12.2 12 13.5V14',
    ]}
  />
);

export const ChevronLeftIcon = (props: BottomTabSvgProps) => (
  <TabSvg {...props} paths={['M15 6l-6 6 6 6']} />
);

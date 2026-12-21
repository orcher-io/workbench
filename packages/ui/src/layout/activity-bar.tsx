'use client';

import { Box, Tooltip, Popover } from '@radix-ui/themes';
import {
  forwardRef,
  useState,
  type ReactNode,
  type CSSProperties,
  memo,
} from 'react';

export interface ActivityBarItem {
  /** Unique identifier */
  id: string;
  /** Icon component */
  icon: ReactNode;
  /** Its name: a tooltip, the button's accessible name, and the text beside the icon when labels show */
  label: string;
  /** Whether this item is active */
  active?: boolean;
  /** Click handler */
  onClick?: () => void;
  /** Popover content — when provided, clicking opens a popover instead of triggering onClick */
  content?: ReactNode;
}

export interface ActivityBarProps {
  /** Logo/brand element at the top */
  logo?: ReactNode;
  /** Callback when logo is clicked */
  onLogoClick?: () => void;
  /** Activity bar items */
  items: ActivityBarItem[];
  /** Secondary items (shown after a separator) */
  secondaryItems?: ActivityBarItem[];
  /** Position of the bar */
  position?: 'left' | 'right';
  /** Bottom items (settings, account, etc.) */
  bottomItems?: ActivityBarItem[];
  /** Show each item's label beside its icon, widening the bar */
  showLabels?: boolean;
  /** Accessible name of the bar */
  'aria-label'?: string;
  /** Additional class name */
  className?: string;
  /** Additional styles */
  style?: CSSProperties;
}

/** Separator line between groups */
const Separator = memo(function Separator() {
  return (
    <Box
      style={{
        width: 24,
        height: 1,
        backgroundColor: 'var(--gray-6)',
        margin: '8px 0',
      }}
    />
  );
});

/** The icon button styling used in the activity bar */
const IconBox = memo(function IconBox({
  item,
  onClick,
  showLabel = false,
}: {
  item: ActivityBarItem;
  onClick?: () => void;
  showLabel?: boolean;
}) {
  const activate = onClick ?? item.onClick;
  return (
    <Box
      role="button"
      tabIndex={0}
      aria-label={item.label}
      aria-current={item.active ? 'page' : undefined}
      onClick={activate}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          // A click, not a call: an item with a popover opens it from the
          // trigger around this box
          e.currentTarget.click();
        }
      }}
      style={{
        width: showLabel ? '100%' : 36,
        height: 36,
        display: 'flex',
        alignItems: 'center',
        justifyContent: showLabel ? 'flex-start' : 'center',
        gap: 10,
        padding: showLabel ? '0 8px' : 0,
        boxSizing: 'border-box',
        borderRadius: 8,
        cursor: 'pointer',
        backgroundColor: item.active ? 'var(--accent-4)' : 'transparent',
        color: item.active ? 'var(--accent-11)' : 'var(--gray-11)',
        transition: 'all 0.15s ease',
        margin: '2px 0',
      }}
      onMouseEnter={(e) => {
        if (!item.active) {
          e.currentTarget.style.backgroundColor = 'var(--gray-4)';
          e.currentTarget.style.color = 'var(--gray-12)';
        }
      }}
      onMouseLeave={(e) => {
        if (!item.active) {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = 'var(--gray-11)';
        }
      }}
    >
      <Box style={{ display: 'flex', flexShrink: 0 }}>{item.icon}</Box>
      {showLabel && (
        <Box
          as="span"
          style={{ fontSize: 12, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
        >
          {item.label}
        </Box>
      )}
    </Box>
  );
});

/** Activity bar icon button — wraps in Popover if content is provided, otherwise Tooltip */
const ActivityBarButton = memo(function ActivityBarButton({
  item,
  position,
  showLabel = false,
}: {
  item: ActivityBarItem;
  position: 'left' | 'right';
  showLabel?: boolean;
}) {
  const [open, setOpen] = useState(false);

  if (item.content) {
    return (
      <Popover.Root open={open} onOpenChange={setOpen}>
        <Popover.Trigger>
          <Box style={{ width: showLabel ? '100%' : undefined }}>
            <IconBox item={{ ...item, active: item.active || open }} showLabel={showLabel} />
          </Box>
        </Popover.Trigger>
        <Popover.Content
          side={position === 'left' ? 'right' : 'left'}
          align="end"
          sideOffset={8}
          style={{ padding: 0, borderRadius: 0, overflow: 'visible' }}
        >
          {item.content}
        </Popover.Content>
      </Popover.Root>
    );
  }

  // The label is on the button already: no tooltip to repeat it
  if (showLabel) return <IconBox item={item} showLabel />;

  return (
    <Tooltip
      content={item.label}
      side={position === 'left' ? 'right' : 'left'}
      sideOffset={8}
    >
      <Box>
        <IconBox item={item} />
      </Box>
    </Tooltip>
  );
});

/**
 * Activity bar component (vertical icon bar)
 */
export const ActivityBar = forwardRef<HTMLDivElement, ActivityBarProps>(
  (
    {
      logo,
      onLogoClick,
      items,
      secondaryItems = [],
      position = 'left',
      bottomItems = [],
      showLabels = false,
      'aria-label': ariaLabel = 'Activity bar',
      className,
      style,
    },
    ref,
  ) => {
    return (
      <Box
        ref={ref}
        role="navigation"
        aria-label={ariaLabel}
        className={className}
        style={{
          width: showLabels ? 168 : 48,
          minWidth: showLabels ? 168 : 48,
          boxSizing: 'border-box',
          paddingLeft: showLabels ? 6 : 0,
          paddingRight: showLabels ? 6 : 0,
          paddingTop: 8,
          paddingBottom: 8,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          backgroundColor: 'var(--gray-1)',
          borderRight:
            position === 'left' ? '1px solid var(--gray-6)' : undefined,
          borderLeft:
            position === 'right' ? '1px solid var(--gray-6)' : undefined,
          ...style,
        }}
      >
        {/* Logo at top */}
        {logo && (
          <Box
            onClick={onLogoClick}
            style={{
              width: 36,
              height: 36,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: onLogoClick ? 'pointer' : 'default',
              marginBottom: 8,
            }}
          >
            {logo}
          </Box>
        )}

        {/* Main items */}
        <Box
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
          {items.map((item) => (
            <ActivityBarButton key={item.id} item={item} position={position} showLabel={showLabels} />
          ))}

          {/* Secondary items with separator */}
          {secondaryItems.length > 0 && (
            <>
              <Separator />
              {secondaryItems.map((item) => (
                <ActivityBarButton
                  key={item.id}
                  item={item}
                  position={position}
                  showLabel={showLabels}
                />
              ))}
            </>
          )}
        </Box>

        {/* Bottom items */}
        {bottomItems.length > 0 && (
          <>
            <Separator />
            <Box
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '100%',
              }}
            >
              {bottomItems.map((item) => (
                <ActivityBarButton
                  key={item.id}
                  item={item}
                  position={position}
                  showLabel={showLabels}
                />
              ))}
            </Box>
          </>
        )}
      </Box>
    );
  },
);

ActivityBar.displayName = 'ActivityBar';

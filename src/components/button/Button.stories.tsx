import { fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { ThemeOverride } from '../../theme';
import { CalendarIcon } from '../calendar';
import { Button } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    as: {
      control: 'inline-radio',
      options: ['button', 'a'],
    },
    variant: {
      control: 'inline-radio',
      options: ['fill', 'outline', 'text'],
    },
    size: {
      control: 'inline-radio',
      options: ['S', 'M', 'L'],
    },
    disabled: {
      control: 'boolean',
    },
    children: {
      control: 'text',
    },
    icon: {
      control: 'inline-radio',
      options: ['none', 'calendar'],
      mapping: {
        none: undefined,
        calendar: <CalendarIcon />,
      },
    },
  },
  args: {
    as: 'button',
    variant: 'outline',
    size: 'M',
    disabled: false,
    icon: 'none',
    children: 'Кнопка',
    onClick: fn(),
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Fill: Story = {
  args: {
    variant: 'fill',
    children: 'Fill кнопка',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline кнопка',
  },
};

export const Text: Story = {
  args: {
    variant: 'text',
    children: 'Text кнопка',
  },
};

export const Small: Story = {
  args: {
    size: 'S',
    variant: 'fill',
    children: 'Размер S',
  },
};

export const Large: Story = {
  args: {
    size: 'L',
    variant: 'fill',
    children: 'Размер L',
  },
};

export const WithIcon: Story = {
  args: {
    variant: 'fill',
    icon: 'calendar',
    children: 'Выбрать дату',
  },
};

export const Disabled: Story = {
  args: {
    variant: 'fill',
    disabled: true,
    children: 'Отключена',
  },
};

export const AsLink: Story = {
  args: {
    variant: 'outline',
    children: 'Кнопка-ссылка',
  },
  render: ({ variant, size, disabled, icon, children, onClick }) => (
    <Button
      as="a"
      href="https://storybook.js.org"
      target="_blank"
      rel="noreferrer"
      variant={variant}
      size={size}
      disabled={disabled}
      icon={icon}
      onClick={onClick}
    >
      {children}
    </Button>
  ),
};

export const CustomTheme: Story = {
  args: {
    variant: 'fill',
    children: 'Pill + Custom Color',
  },
  render: (args) => (
    <ThemeOverride
      tokens={{
        button: {
          radius: '999px',
          fillBg: '#e11d48',
          fillBgHover: '#be123c',
          fillBgActive: '#9f1239',
        },
      }}
    >
      <Button {...args} />
    </ThemeOverride>
  ),
};

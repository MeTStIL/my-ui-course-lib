import { useState } from 'react';
import { fn } from 'storybook/test';
import type { Meta, StoryObj } from '@storybook/react-vite';
import type { ReactElement } from 'react';
import type { TCalendarProps } from './interface';
import { ThemeOverride } from '../../theme';
import { Calendar } from './Calendar';

const toDate = (value: Date | number | null | undefined): Date | undefined => {
  if (value === null || value === undefined) return undefined;
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
};

const toNullableDate = (value: Date | number | null | undefined): Date | null => {
  if (value === null || value === undefined) return null;
  const parsed = value instanceof Date ? value : new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

type TControlledCalendarInnerProps = Omit<TCalendarProps, 'value'> & {
  initialValue: Date | null;
};

const ControlledCalendarInner = ({
  initialValue,
  month,
  minDate,
  maxDate,
  onValueChange,
  ...otherProps
}: TControlledCalendarInnerProps): ReactElement => {
  const [selectedDate, setSelectedDate] = useState<Date | null>(initialValue);

  const handleValueChange = (date: Date) => {
    setSelectedDate(date);
    onValueChange?.(date);
  };

  return (
    <Calendar
      {...otherProps}
      value={selectedDate}
      month={toDate(month)}
      minDate={toDate(minDate)}
      maxDate={toDate(maxDate)}
      onValueChange={handleValueChange}
    />
  );
};

const ControlledCalendar = ({ value, ...otherProps }: TCalendarProps): ReactElement => {
  const initialValue = toNullableDate(value);
  const valueKey = initialValue ? initialValue.getTime() : 'null';

  return <ControlledCalendarInner key={valueKey} {...otherProps} initialValue={initialValue} />;
};

const today = new Date();
const maxDateLimit = new Date(today.getFullYear(), today.getMonth() + 2, today.getDate());

const meta = {
  title: 'Components/Calendar',
  component: Calendar,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    value: {
      control: 'date',
    },
    month: {
      control: 'date',
    },
    minDate: {
      control: 'date',
    },
    maxDate: {
      control: 'date',
    },
    autoFocus: {
      control: 'boolean',
    },
    isDateDisabled: {
      control: false,
    },
    renderItem: {
      control: false,
    },
  },
  args: {
    value: today,
    autoFocus: false,
    onValueChange: fn(),
    onMonthChange: fn(),
  },
  render: (args) => <ControlledCalendar {...args} />,
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Unselected: Story = {
  args: {
    value: null,
  },
};

export const WithRestrictions: Story = {
  args: {
    value: null,
    minDate: today,
    maxDate: maxDateLimit,
    isDateDisabled: (date) => date.getDay() === 2,
  },
};

export const CustomTheme: Story = {
  args: {
    value: today,
  },
  render: (args) => (
    <ThemeOverride
      tokens={{
        calendar: {
          radius: '20px',
          dayRadius: '999px',
          daySelectedBg: '#e11d48',
          dayBorderFocus: '#e11d48',
          todayDot: '#e11d48',
        },
      }}
    >
      <ControlledCalendar {...args} />
    </ThemeOverride>
  ),
};

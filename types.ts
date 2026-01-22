import React from 'react';

export type CardVariant = 'accent' | 'default';

export interface CardProps {
  variant: CardVariant;
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}
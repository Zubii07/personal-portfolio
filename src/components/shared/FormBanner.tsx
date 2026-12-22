import type { ReactNode } from 'react';
import { Icon } from './Icon';

interface FormBannerProps {
  tone: 'success' | 'error';
  title: string;
  children: ReactNode;
}

export const FormBanner = ({ tone, title, children }: FormBannerProps) => (
  <div className={`flex gap-3.5 rounded-xl border p-[18px] ${tone === 'success' ? 'border-success' : 'border-danger'}`}>
    <Icon
      name={tone === 'success' ? 'check' : 'alert'}
      size={22}
      className={tone === 'success' ? 'text-success' : 'text-danger'}
    />
    <div className="min-w-0">
      <p className="font-semibold">{title}</p>
      <p className="text-[15px] text-muted">{children}</p>
    </div>
  </div>
);

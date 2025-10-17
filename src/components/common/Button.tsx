import React from 'react';
import { Button as AntButton, ButtonProps as AntButtonProps, Tooltip } from 'antd';

export interface ButtonProps extends Omit<AntButtonProps, 'title'> {
  tooltip?: string;
  iconSize?: number;
}

export const Button: React.FC<ButtonProps> = ({
  tooltip,
  icon,
  iconSize,
  children,
  ...rest
}) => {
  const iconWithSize = icon && iconSize
    ? React.cloneElement(icon as React.ReactElement, {
        style: { fontSize: iconSize, ...(icon as React.ReactElement).props?.style },
      })
    : icon;

  const button = (
    <AntButton icon={iconWithSize} {...rest}>
      {children}
    </AntButton>
  );

  if (tooltip) {
    return <Tooltip title={tooltip}>{button}</Tooltip>;
  }

  return button;
};

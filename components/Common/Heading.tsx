import clsx from "clsx";
import { ReactNode, ElementType } from "react";

interface HeadingProps {
  children: ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  className?: string;
}

export default function Heading({
  children,
  level = 2,
  className,
}: HeadingProps) {
  const Tag: ElementType = `h${level}`;

  return <Tag className={clsx(className)}>{children}</Tag>;
}
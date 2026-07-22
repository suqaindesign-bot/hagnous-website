import clsx from "clsx";
import { ReactNode } from "react";

interface ParagraphProps {
  children: ReactNode;
  className?: string;
}

export default function Paragraph({
  children,
  className,
}: ParagraphProps) {
  return (
    <p className={clsx(className)}>
      {children}
    </p>
  );
}
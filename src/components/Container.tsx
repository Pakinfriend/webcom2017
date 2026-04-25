import clsx from "clsx";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
}

export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={clsx(className, "max-w-6xl mx-auto px-4")}>{children}</div>
  );
}

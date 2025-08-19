import { cn } from "../lib/utils";

const Wrapper = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto px-6 sm:max-w-xl sm:px-8 md:max-w-2xl md:px-10 lg:max-w-3xl lg:px-12 xl:max-w-6xl xl:px-16",
        className
      )}
    >
      {children}
    </div>
  );
};
export default Wrapper;

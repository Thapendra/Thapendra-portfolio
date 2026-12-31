import type { ReactNode } from "react";

export const DraftingRails = () => (
  <div className="draft-rails" aria-hidden="true">
    <div className="draft-rails-inner" />
  </div>
);

export const Divider = () => <div className="hairline-divider" aria-hidden="true" />;

export const Frame = ({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) => (
  <div id={id} className={`frame ${className}`}>
    {children}
  </div>
);

import { motion } from "framer-motion";
import { ReactNode, ComponentType } from "react";

export function PageHeader({
  title,
  subtitle,
  actions,
  icon: Icon,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  icon?: ComponentType<{ className?: string }>;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="neu grid grid-cols-[minmax(0,1fr)] sm:flex sm:items-center justify-between gap-3 mb-4 px-4 py-3"
    >
      <div className="flex items-center gap-3 min-w-0">
        {Icon && (
          <div className="neu-primary w-10 h-10 rounded-full flex items-center justify-center shrink-0">
            <Icon className="h-4 w-4" />
          </div>
        )}
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight truncate">{title}</h1>
          {subtitle && <p className="text-muted-foreground mt-0.5 text-[13px]">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </motion.div>
  );
}

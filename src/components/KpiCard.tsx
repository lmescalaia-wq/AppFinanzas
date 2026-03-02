import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface KpiCardProps {
    title: string;
    value: string;
    subtitle?: string;
    icon?: React.ReactNode;
    trend?: {
        value: string;
        isPositive: boolean;
    };
    className?: string;
}

export const KpiCard: React.FC<KpiCardProps> = ({
    title,
    value,
    subtitle,
    icon,
    trend,
    className
}) => {
    return (
        <div className={cn(
            "bg-card border border-slate-800 rounded-xl p-5 shadow-sm hover:shadow-glow transition-all duration-300",
            className
        )}>
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">{title}</h3>
                {icon && <div className="text-accent-primary opacity-80">{icon}</div>}
            </div>

            <div className="flex flex-col">
                <span className="text-2xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
                    {value}
                </span>

                {subtitle && (
                    <span className="text-slate-500 text-xs mt-1">
                        {subtitle}
                    </span>
                )}

                {trend && (
                    <div className={cn(
                        "flex items-center text-xs mt-2 font-medium",
                        trend.isPositive ? "text-emerald-500" : "text-rose-500"
                    )}>
                        {trend.value}
                    </div>
                )}
            </div>
        </div>
    );
};

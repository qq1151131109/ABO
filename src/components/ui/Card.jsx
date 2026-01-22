import React from 'react';
import { cn } from '../../utils/cn';

export const Card = React.forwardRef(({ className, children, ...props }, ref) => {
    return (
        <div
            ref={ref}
            className={cn(
                "bg-white rounded-2xl shadow-md border border-gray-100/80",
                "hover:shadow-lg transition-all duration-300",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
});

Card.displayName = 'Card';

export const CardContent = React.forwardRef(({ className, children, ...props }, ref) => {
    return (
        <div ref={ref} className={cn("p-6", className)} {...props}>
            {children}
        </div>
    );
});

CardContent.displayName = 'CardContent';


import * as React from 'react';
import { Search, X } from 'lucide-react';

import { cn } from '@/lib/utils';

interface SearchProps extends Omit<
    React.ComponentProps<'input'>,
    'type'
> {
    onSearch?: (value: string) => void;
    onClear?: () => void;
    containerClassName?: string;
    buttonText?: string;
    showButton?: boolean;
}

function SearchField({
                         value,
                         onChange,
                         onSearch,
                         onClear,
                         containerClassName,
                         className,
                         buttonText = 'Search',
                         showButton = true,
                         placeholder = 'Search...',
                         ...props
                     }: SearchProps) {
    const [internalValue, setInternalValue] = React.useState('');

    const isControlled = value !== undefined;
    const searchValue = isControlled
        ? String(value ?? '')
        : internalValue;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (!isControlled) {
            setInternalValue(event.target.value);
        }

        onChange?.(event);
    };

    const handleClear = () => {
        if (!isControlled) {
            setInternalValue('');
        }

        if (props.name) {
            // Controlled form integration remains the caller's responsibility.
        }

        onClear?.();
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSearch?.(searchValue.trim());
    };

    return (
        <form
            onSubmit={handleSubmit}
            className={cn('flex w-full items-center gap-2', containerClassName)}
        >
            <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

                <input
                    value={searchValue}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className={cn(
                        'h-10 w-full rounded-md border border-input bg-background px-9 pr-9 text-sm shadow-sm outline-none transition-colors',
                        'placeholder:text-muted-foreground',
                        'focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/50',
                        'disabled:cursor-not-allowed disabled:opacity-50',
                        className,
                    )}
                    {...props}
                />

                {searchValue && (
                    <button
                        type="button"
                        onClick={handleClear}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                        <X className="size-4" />
                    </button>
                )}
            </div>

            {showButton && (
                <button
                    type="submit"
                    className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50"
                    disabled={props.disabled}
                >
                    {buttonText}
                </button>
            )}
        </form>
    );
}

export { SearchField };
export type { SearchProps };

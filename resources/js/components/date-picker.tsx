import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';

export default function DatePicker(actions: {
    onChange: (date: Date | undefined) => void;
    defaultValue?: Date;
}) {
    const [date, setDate] = useState<Date | undefined>();

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    data-empty={!date}
                    className="justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
                >
                    <CalendarIcon />
                    {actions.defaultValue ? (
                        format(actions.defaultValue, 'PPP')
                    ) : date ? (
                        format(date, 'PPP')
                    ) : (
                        <span>Pick a date</span>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
                <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(e) => {
                        setDate(e);
                        actions.onChange(e);
                    }}
                />
            </PopoverContent>
        </Popover>
    );
}

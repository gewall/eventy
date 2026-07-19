import { Head, useForm } from '@inertiajs/react';
import { format } from 'date-fns';
import DatePicker from '@/components/date-picker';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldError,
    FieldGroup,
    FieldLabel,
    FieldLegend,
    FieldSet,
} from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Spinner } from '@/components/ui/spinner';
import { Textarea } from '@/components/ui/textarea';
import type { EventCreateForm, EventType, PriceType } from '@/types/event';

export default function CreateEvent() {
    const { data, setData, processing, errors,post } = useForm<EventCreateForm>({
        title: '',
        description: '',
        start_date: '',
        end_date: '',
        quota: 0,
        type: 'online' as EventType,
        location: '',
        price_type: 'free' as PriceType,
        price: 0,
        bank_name: '',
        bank_account_name: '',
        bank_account_number: '',
        payment_instructions: '',
        require_identity_card: false,
        require_payment_proof: false,
        pic_name: '',
        pic_number: '',
        pic_email: '',
    });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        post('/dashboard/events', {
            onSuccess: () => {

            },
            onError: (errors) => {
                console.error(errors);
            },
        });
    }

    return (
        <>
            <Head title="Create Event" />
            <div className="p-4">
                <form onSubmit={handleSubmit}>
                    <FieldSet>
                        <FieldLegend>Create Event</FieldLegend>
                        <FieldDescription>Create a new event</FieldDescription>
                        <FieldGroup>
                            <Field orientation="horizontal">
                                <FieldContent>
                                    <FieldLabel>Title</FieldLabel>
                                    <Input
                                        type="text"
                                        name="title"
                                        placeholder="Enter event title..."
                                        value={data.title}
                                        onChange={(e) =>
                                            setData('title', e.target.value)
                                        }
                                    />
                                    {errors.title && <FieldError>{errors.title}</FieldError>}
                                </FieldContent>
                                <FieldContent>
                                    <FieldLabel>Slug</FieldLabel>
                                    <Input
                                        type="text"
                                        name="slug"
                                        placeholder="Enter event title to generate slug..."
                                        value={data.title.split(' ').join('-').toLowerCase()}
                                        disabled
                                        className="bg-muted text-muted-foreground"
                                    />
                                </FieldContent>
                            </Field>
                            <Field orientation="horizontal">
                                <FieldContent>
                                    <FieldLabel>Start Date</FieldLabel>
                                    <DatePicker
                                        onChange={(date: Date | undefined) =>
                                            setData(
                                                'start_date',
                                                format(
                                                    date as Date,
                                                    'yyyy-MM-dd',
                                                ),
                                            )
                                        }
                                    />
                                    {errors.start_date && <FieldError>{errors.start_date}</FieldError>}
                                </FieldContent>
                                <FieldContent>
                                    <FieldLabel>End Date</FieldLabel>
                                    <DatePicker
                                        onChange={(date: Date | undefined) =>
                                            setData(
                                                'end_date',
                                                format(
                                                    date as Date,
                                                    'yyyy-MM-dd',
                                                ),
                                            )
                                        }
                                    />
                                    {errors.end_date && <FieldError>{errors.end_date}</FieldError>}
                                </FieldContent>
                            </Field>
                            <Field orientation="horizontal">
                                <FieldContent>
                                    <FieldLabel>Quota</FieldLabel>
                                    <Input
                                        type="number"
                                        value={data.quota}
                                        placeholder="Enter event quota..."
                                        onChange={(e) =>
                                            setData(
                                                'quota',
                                                parseInt(e.target.value),
                                            )
                                        }
                                    />
                                    {errors.quota && <FieldError>{errors.quota}</FieldError>}
                                </FieldContent>
                                <FieldContent>
                                    <FieldLabel>Event Type</FieldLabel>
                                    <Select
                                        value={data.type}
                                        onValueChange={(e: EventType) =>
                                            setData('type', e)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select event type..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectItem value="online">
                                                    Online
                                                </SelectItem>
                                                <SelectItem value="offline">
                                                    Offline
                                                </SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    {errors.type && <FieldError>{errors.type}</FieldError>}
                                </FieldContent>
                            </Field>
                            <Field orientation={'horizontal'}>
                                <FieldContent>
                                    <FieldLabel>Location</FieldLabel>
                                    <Input
                                        placeholder="Enter location or url..."
                                        value={data.location}
                                        onChange={(e) =>
                                            setData('location', e.target.value)
                                        }
                                    />
                                    {errors.location && <FieldError>{errors.location}</FieldError>}
                                </FieldContent>
                            </Field>
                            <Field>
                                <FieldContent>
                                    <FieldLabel>Description</FieldLabel>
                                    <Textarea
                                        placeholder="Enter description..."
                                        value={data.description}
                                        onChange={(e) =>
                                            setData(
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.description && <FieldError>{errors.description}</FieldError>}
                                </FieldContent>
                            </Field>
                            <Field orientation={'horizontal'}>
                                <FieldContent>
                                    <FieldLabel>Price</FieldLabel>
                                    <Input
                                        type="number"
                                        value={data.price}
                                        placeholder="Set to 0 if free..."
                                        onChange={(e) =>
                                            setData(
                                                'price',
                                                parseInt(e.target.value),
                                            )
                                        }
                                    />
                                    {errors.price && <FieldError>{errors.price}</FieldError>}
                                </FieldContent>
                                <FieldContent>
                                    <FieldLabel>Price Type</FieldLabel>
                                    <Select
                                        value={data.price_type}
                                        onValueChange={(e: PriceType) =>
                                            setData('price_type', e)
                                        }
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select price type..." />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectItem value="free">
                                                    Free
                                                </SelectItem>
                                                <SelectItem value="paid">
                                                    Paid
                                                </SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    {errors.price_type && <FieldError>{errors.price_type}</FieldError>}
                                </FieldContent>
                            </Field>
                            <Field orientation="horizontal">
                                <FieldContent>
                                    <FieldLabel>Bank Name</FieldLabel>
                                    <Input
                                        type="text"
                                        placeholder="Leave it blank if not needed..."
                                        value={data.bank_name}
                                        onChange={(e) =>
                                            setData('bank_name', e.target.value)
                                        }
                                    />
                                    {errors.bank_name && <FieldError>{errors.bank_name}</FieldError>}
                                </FieldContent>
                                <FieldContent>
                                    <FieldLabel>Bank Account Number</FieldLabel>
                                    <Input
                                        type="text"
                                        placeholder="Leave it blank if not needed..."
                                        value={data.bank_account_number}
                                        onChange={(e) =>
                                            setData(
                                                'bank_account_number',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.bank_account_number && <FieldError>{errors.bank_account_number}</FieldError>}
                                </FieldContent>
                                <FieldContent>
                                    <FieldLabel>Bank Account Name</FieldLabel>
                                    <Input
                                        type="text"
                                        placeholder="Leave it blank if not needed..."
                                        value={data.bank_account_name}
                                        onChange={(e) =>
                                            setData(
                                                'bank_account_name',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.bank_account_name && <FieldError>{errors.bank_account_name}</FieldError>}
                                </FieldContent>
                            </Field>
                            <Field>
                                <FieldContent>
                                    <FieldLabel>Payment Instruction</FieldLabel>
                                    <Textarea

                                        placeholder="Leave it blank if not needed..."
                                        value={data.payment_instructions}
                                        onChange={(e) =>
                                            setData(
                                                'payment_instructions',
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.payment_instructions && <FieldError>{errors.payment_instructions}</FieldError>}
                                </FieldContent>
                            </Field>
                            <Field>
                                <FieldContent>
                                    <FieldLabel>Optional Requirements</FieldLabel>
                                    <FieldDescription>
                                        Recommended to include a copy of your participant's identity card and payment proof.
                                    </FieldDescription>
                                    <Field orientation="horizontal">
                                        <Checkbox id="require_identity_card" onCheckedChange={(e) => setData('require_identity_card', e as boolean)}/>
                                        <FieldLabel className='font-normal' htmlFor="require_identity_card">Identity Card</FieldLabel>
                                        {errors.require_identity_card && <FieldError>{errors.require_identity_card}</FieldError>}
                                    </Field>
                                    <Field orientation="horizontal">
                                        <Checkbox id="require_payment_proof" onCheckedChange={(e) => setData('require_payment_proof', e as boolean)}/>
                                        <FieldLabel className='font-normal' htmlFor="require_payment_proof" >Payment Proof</FieldLabel>
                                        {errors.require_payment_proof && <FieldError>{errors.require_payment_proof}</FieldError>}
                                    </Field>
                                </FieldContent>
                            </Field>
                            <Field orientation="horizontal">
                                <FieldContent>
                                    <FieldLabel>PIC Name</FieldLabel>
                                    <Input placeholder='Enter person in charge name...' value={data.pic_name} onChange={(e) => setData('pic_name', e.target.value)} />
                                    {errors.pic_name && <FieldError>{errors.pic_name}</FieldError>}
                                </FieldContent>
                                <FieldContent>
                                    <FieldLabel>PIC Phone Number</FieldLabel>
                                    <Input placeholder='Enter person in charge number...' value={data.pic_number} onChange={(e) => setData('pic_number', e.target.value)} />
                                    {errors.pic_number && <FieldError>{errors.pic_number}</FieldError>}
                                </FieldContent>
                                <FieldContent>
                                    <FieldLabel>PIC Email</FieldLabel>
                                    <Input type='email' placeholder='Enter person in charge email...' value={data.pic_email} onChange={(e) => setData('pic_email', e.target.value)} />
                                    {errors.pic_email && <FieldError>{errors.pic_email}</FieldError>}
                                </FieldContent>
                            </Field>
                        </FieldGroup>
                        <Field orientation={"horizontal"}>
                            <div>
                                <Button type="submit" disabled={processing}>{ processing && <Spinner/>}Save</Button>
                            </div>

                        </Field>
                    </FieldSet>
                </form>
            </div>
        </>
    );
}

CreateEvent.layout = {
    breadcrumbs: [
        { title: 'Events', href: '/dashboard/events' },
        { title: 'Create Event', href: '/dashboard/events/create' },
    ],
};

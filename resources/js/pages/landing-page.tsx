import { Head, Link } from '@inertiajs/react';
import { ChevronRight } from 'lucide-react';

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { faqList } from '@/lib/faq';
import { login } from '@/routes';

const AppName = import.meta.env.VITE_APP_NAME;

export default function LandingPage() {
    return (
        <>
            <Head title={AppName} />
            <div>
                <div className="flex h-96 flex-col justify-center md:w-md">
                    <h2 className="text-2xl font-bold">
                        Event Planning, Simplified.
                    </h2>
                    <h5 className="text-md text-muted-foreground">
                        Say goodbye to chaotic spreadsheets. Discover the
                        all-in-one platform that streamlines your entire event
                        workflow from draft to countdown.
                    </h5>
                    <div className="py-2">
                        <Button
                            variant={'outline'}
                            className="text-sm text-muted-foreground"
                        >
                            <Link href={login()}>
                                <span className="flex items-center gap-2">
                                    Start Planning Now <ChevronRight />
                                </span>
                            </Link>
                        </Button>
                    </div>
                </div>
                <div className="mx-auto flex flex-col justify-around gap-4 md:flex-row md:gap-2">
                    <div className="text-center md:w-md">
                        <h4 className="text-2xl font-bold">The Problems</h4>
                        <p className="text-center text-muted-foreground">
                            Traditional event planning wastes time, leaks
                            potential revenue, and leaves your team burned out.
                            Without a centralized system, human errors
                            happen—resulting in oversold tickets, communication
                            gaps, and missed opportunities.
                        </p>
                    </div>
                    <div className="text-center md:w-md">
                        <h4 className="text-2xl font-bold">The Solution</h4>
                        <p className="text-center text-muted-foreground">
                            Stop jumping between scattered apps. {AppName}{' '}
                            brings your entire event workflow together,
                            automating the boring logistics so you can focus on
                            building unforgettable experiences.
                        </p>
                    </div>
                </div>
                <div className="mt-28 space-y-2">
                    <h4 className="text-lg font-bold">
                        FAQ -{' '}
                        <span className={'font-light text-muted-foreground'}>
                            Quick Answers to Your Questions
                        </span>
                    </h4>
                    <Accordion
                        defaultValue={'4'}
                        type="single"
                        className="max-w-lg"
                    >
                        {faqList.map((faq) => (
                            <AccordionItem value={faq.id} key={faq.id}>
                                <AccordionTrigger>{faq.title}</AccordionTrigger>
                                <AccordionContent>
                                    {faq.content}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
                <div className="my-12" />
            </div>
        </>
    );
}

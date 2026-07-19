type FaqType = {
    id: string;
    title: string;
    content: string;
};

export const faqList: FaqType[] = [
    {
        id: '1',
        title: 'How does Eventy help me save time?',
        content:
            'By automating your entire workflow. Instead of jumping between spreadsheets for attendee lists, form builders for registration, and manual bank checks for payments, our platform handles everything in one place. Tickets are sent automatically as soon as payments are verified.',
    },
    {
        id: '2',
        title: 'Can I manage both online and offline (in-person) events?',
        content:
            'Absolutely! Eventy is versatile. For in-person events, we provide check-in tools and QR code scanning features for your on-site team. For virtual events, you can easily integrate links to platforms like Zoom, Youtube Live, or Twitch with passcode as your attendees code.',
    },
    {
        id: '3',
        title: 'Is there a limit to how many attendees or events I can host?',
        content:
            'No, our platform is built to scale. Whether you are hosting an intimate 20-person workshop or a massive festival with 10,000+ attendees, our infrastructure ensures smooth ticket sales and registration without crashes.',
    },
    {
        id: '4',
        title: 'Is it free?',
        content: 'Absolutely.',
    },
];

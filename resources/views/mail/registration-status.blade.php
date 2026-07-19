<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Event Registration Status</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f4f5f7;
            margin: 0;
            padding: 0;
            -webkit-font-smoothing: antialiased;
        }
        .wrapper {
            width: 100%;
            table-layout: fixed;
            background-color: #f4f5f7;
            padding-bottom: 40px;
            padding-top: 40px;
        }
        .container {
            max-width: 600px;
            background-color: #ffffff;
            margin: 0 auto;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        }
        .header {
            padding: 30px;
            text-align: center;
            color: white;
        }
        /* Change header color based on status */
        .status-approved {
            background-color: #10b981; /* Green */
        }
        .status-pending {
            background-color: #f59e0b; /* Yellow/Orange */
        }
        .status-rejected {
            background-color: #ef4444; /* Red */
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
            font-weight: 600;
        }
        .content {
            padding: 30px;
            color: #374151;
            line-height: 1.6;
        }
        .content h2 {
            font-size: 18px;
            margin-top: 0;
        }
        .event-details {
            background-color: #f9fafb;
            border: 1px solid #e5e7eb;
            border-radius: 6px;
            padding: 20px;
            margin: 20px 0;
        }
        .event-details table {
            width: 100%;
            border-collapse: collapse;
        }
        .event-details td {
            padding: 6px 0;
            vertical-align: top;
        }
        .label {
            font-weight: 600;
            color: #4b5563;
            width: 30%;
        }
        .value {
            color: #1f2937;
        }
        .btn-container {
            text-align: center;
            margin: 30px 0 10px;
        }
        .btn {
            background-color: #4f46e5; /* Indigo */
            color: #ffffff !important;
            padding: 12px 24px;
            text-decoration: none;
            border-radius: 6px;
            font-weight: 600;
            display: inline-block;
        }
        .footer {
            background-color: #f9fafb;
            padding: 20px;
            text-align: center;
            font-size: 12px;
            color: #9ca3af;
            border-top: 1px solid #e5e7eb;
        }
    </style>
</head>
<body>
    <div class="wrapper">
        <div class="container">
            <!-- Dynamic Header based on status -->
            <div class="header
                @if($registration->status === 'approved') status-approved
                @elseif($registration->status === 'cancelled') status-rejected
                @else status-pending @endif">
                <h1>
                    @if($registration->status === 'approved')
                        Registration Approved! 🎉
                    @elseif($registration->status === 'cancelled')
                        Registration Cancelled
                    @else
                        Registration in Process
                    @endif
                </h1>
            </div>

            <!-- Email Content -->
            <div class="content">
                <h2>Hello {{ $attendee->name }},</h2>

                @if($registration->status === 'approved')
                    <p>Congratulations! Your registration for <strong>{{ $event->title }}</strong> has been successfully verified and approved. Here are the full details of the event you will be attending:</p>
                @elseif($registration->status === 'cancelled')
                    <p>Thank you for registering. However, we regret to inform you that your registration for <strong>{{ $event->title }}</strong> could not be approved at this time.</p>
                    @if(!empty($registration->rejection_reason))
                        <p><strong>Reason for cancellation:</strong> <br> <span style="color: #ef4444;">{{ $registration->rejection_reason }}</span></p>
                    @endif
                @else
                    <p>Thank you for registering for <strong>{{ $event->title }}</strong>. Your registration is currently being reviewed by our team. We will send you a confirmation as soon as your status is updated.</p>
                @endif

                <!-- Event Details Summary -->
                <div class="event-details">
                    <table>
                        <tr>
                            <td class="label">Event Name</td>
                            <td class="value">: {{ $event->title }}</td>
                        </tr>
                        <tr>
                            <td class="label">Date</td>
                            <td class="value">: {{ $event->start_date }}</td>
                        </tr>
                        <tr>
                            <td class="label">Location/Platform</td>
                            <td class="value">: {{ $event->location }}</td>
                        </tr>
                    </table>
                </div>


                @if($registration->status === 'approved')
                    <p>Please find your electronic ticket or access credentials for the event below:</p>
                    <div class="btn-container">
                        @if($registration->passcode)
                            <h5>Passcode: {{ $registration->passcode }}</h5>
                        @else
                        <img src="{{ $message->embedData($qrCode, 'qrcode.png', 'image/png') }}" alt="QR Code Tiket" width="200" height="200">
                        @endif
                    </div>
                @elseif($registration->status === 'cancelled')
                    <p>If you believe this is a mistake or have any further questions, please feel free to reach out to our support team.</p>
                @else
                    <p>You can monitor your registration status periodically through your personal dashboard:</p>
                @endif

                <p style="margin-top: 30px;">See you there,<br><strong>The {{ $event->title }} Committee</strong></p>
            </div>

            <!-- Footer -->
            <div class="footer">
                <p>This email is automatically generated by our system. Please do not reply directly to this email.</p>
                <p>&copy; {{ date('Y') }} {{ $event->title }}. All rights reserved.</p>
            </div>
        </div>
    </div>
</body>
</html>

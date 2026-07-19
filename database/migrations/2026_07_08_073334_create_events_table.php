<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->foreignId("user_id")->constrained()->onDelete("cascade");
            $table->string('title');
            $table->string('slug')->unique();
            $table->text('description');
            $table->datetime('start_date');
            $table->datetime('end_date');
            $table->integer('quota');

            $table->enum('type', ['online','offline'])->default('online');
            $table->string('location');

            $table->enum('price_type', ['free', 'paid'])->default('free');
            $table->decimal('price', 10, 2)->default(0.00);
            $table->string('bank_name');
            $table->string('bank_account_number');
            $table->string('bank_account_name');
            $table->string('payment_instructions')->nullable();

            $table->boolean("require_identity_card")->default(false);
            $table->boolean("require_payment_proof")->default(false);

            $table->string("pic_name");
            $table->string("pic_number",15);
            $table->string("pic_email");

            $table->boolean("is_checkin_open")->default(false);

            $table->timestamps();
        });

        Schema::create('attendees', function (Blueprint $table) {
            $table->id();
            $table->string("name");
            $table->string("email")->unique();
            $table->timestamps();
        });

        Schema::create('registrations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('event_id')->constrained();
            $table->foreignId('attendee_id')->constrained();

            $table->string("identity_card_path")->nullable();
            $table->string("payment_proof_path")->nullable();

            $table->enum('status', ['pending', 'approved', 'rejected', 'cancelled'])->default('pending');
            $table->string("rejection_reason")->nullable();
            $table->dateTime("payment_deadline")->nullable();

            $table->foreignId("verified_by")->nullable()->constrained('attendees')->onDelete("cascade");
            $table->dateTime("verified_at")->nullable();

            $table->string("passcode",6)->nullable();
            $table->string("qr_token")->nullable()->unique();

            $table->boolean("is_attended")->default(false);
            $table->dateTime("checked_in_at")->nullable();

            $table->timestamps();

            $table->unique(['event_id', 'attendee_id']);
            $table->index(['event_id', 'passcode']);
            $table->index(['event_id', 'qr_token']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('events');
        Schema::dropIfExists('attendees');
        Schema::dropIfExists('registrations');

    }
};

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('deliberations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('council_session_id')->nullable()->constrained('council_sessions')->nullOnDelete();
            $table->string('reference')->unique();
            $table->string('title_ar');
            $table->string('title_fr');
            $table->string('file')->nullable();
            $table->date('deliberation_date');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('deliberations');
    }
};

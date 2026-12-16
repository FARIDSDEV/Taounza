<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('council_sessions', function (Blueprint $table) {
            $table->id();
            $table->string('type_ar');
            $table->string('type_fr');
            $table->date('session_date');
            $table->unsignedInteger('agenda_items_count')->default(0);
            $table->string('minutes_file')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('council_sessions');
    }
};

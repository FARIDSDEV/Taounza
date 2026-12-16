<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('public_contracts', function (Blueprint $table) {
            $table->id();
            $table->string('reference')->unique();
            $table->string('title_ar');
            $table->string('title_fr');
            $table->text('description')->nullable();
            $table->decimal('budget', 14, 2)->nullable();
            $table->date('publication_date');
            $table->date('deadline');
            $table->string('status')->default('open'); // open | closed | awarded
            $table->string('document')->nullable();
            $table->timestamps();
            $table->index('status');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('public_contracts');
    }
};

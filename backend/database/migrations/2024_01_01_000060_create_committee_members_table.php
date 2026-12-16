<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('committee_members', function (Blueprint $table) {
            $table->id();
            $table->foreignId('committee_id')->constrained()->cascadeOnDelete();
            $table->foreignId('council_member_id')->constrained()->cascadeOnDelete();
            $table->string('role_ar')->nullable();
            $table->string('role_fr')->nullable();
            $table->timestamps();
            $table->unique(['committee_id', 'council_member_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('committee_members');
    }
};

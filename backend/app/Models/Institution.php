<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Institution extends Model
{
    protected $fillable = ['name_ar', 'name_fr', 'type_ar', 'type_fr', 'display_order'];
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Douar extends Model
{
    protected $fillable = ['name_ar', 'name_fr', 'population', 'display_order'];
}

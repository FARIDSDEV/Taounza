<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Page extends Model
{
    protected $fillable = [
        'title_ar',
        'title_fr',
        'slug',
        'content_ar',
        'content_fr',
        'meta_description_ar',
        'meta_description_fr',
    ];
}

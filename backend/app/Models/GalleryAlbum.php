<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class GalleryAlbum extends Model
{
    protected $fillable = [
        'title_ar',
        'title_fr',
        'cover',
    ];

    public function images()
    {
        return $this->hasMany(GalleryImage::class)->orderBy('display_order');
    }
}

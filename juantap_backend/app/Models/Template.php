<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Template extends Model
{
    protected $fillable = [
        'slug',
        'name',
        'description',
        'description_font',
        'description_font_size',
        'description_bg',
        'preview_url',
        'thumbnail_url',
        'is_premium',
        'created_at',
        'updated_at',
        'category',
        'price',
        'original_price',
        'discount',
        'features',
        'colors',
        'fonts',
        'title_font',
        'font_size',
        'layout',
        'hide_header',
        'hide_footer',
        'profile_cover',
        'profile_image',
        'profile_style',
        'profile_shape',
        'profile_border',
        'profile_size',
        'card_height',
        'card_width',
        'card_background',
        'social_style',
        'connect_style',
        'tags',
        'is_popular',
        'is_new',
        'downloads',
        'is_hidden'
    ];


    protected $casts = [
        'features' => 'array',
        'colors' => 'array',
        'fonts' => 'array',
        'tags' => 'array',
        'is_premium' => 'boolean',
        'is_popular' => 'boolean',
        'is_new' => 'boolean',
        'is_hidden' => 'boolean',
        'hide_header' => 'boolean',
        'hide_footer' => 'boolean',
        'description_font_size' => 'integer',
        'font_size' => 'integer',
        'profile_border' => 'integer',
        'profile_size' => 'integer',
        'card_height' => 'integer',
        'card_width' => 'integer',
        'price' => 'decimal:2',
        'original_price' => 'decimal:2',
        'discount' => 'integer',
        'downloads' => 'integer',
    ];


    /**
     * Use slug instead of id for route binding.
     */
    public function getRouteKeyName()
    {
        return 'slug';
    }

    /**
     * Relationships
     */
    public function profiles()
    {
        return $this->hasMany(Profile::class);
    }

    public function paymentProofs()
    {
        return $this->hasMany(PaymentProof::class);
    }

    public function templateUnlocks()
    {
        return $this->hasMany(TemplateUnlock::class);
    }

    /**
     * Accessors
     */
    public function getPreviewUrlAttribute($value)
    {
        if (!$value)
            return null;
        return \Storage::url($value);
    }

    public function getThumbnailUrlAttribute($value)
    {
        if (!$value)
            return null;
        return \Storage::url($value);
    }

    public function getProfileCoverAttribute($value)
    {
        if (!$value)
            return null;
        return \Storage::url($value);
    }

    public function getProfileImageAttribute($value)
    {
        if (!$value)
            return null;
        return \Storage::url($value);
    }
}
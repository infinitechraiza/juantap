<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use App\Models\Template;

class TemplateController extends Controller
{
    public function index(Request $request)
    {
        $query = Template::query();

        // Filter hidden templates
        if ($request->has('hidden')) {
            $hidden = filter_var($request->hidden, FILTER_VALIDATE_BOOLEAN);
            $query->where('is_hidden', $hidden ? 1 : 0);
        } else {
            if (!$request->user() || !$request->user()->is_admin) {
                $query->where('is_hidden', false);
            }
        }

        $templates = $query->get()->map(function ($template) {
            return [
                'id' => $template->id,
                'slug' => $template->slug,
                'name' => $template->name,
                'description' => $template->description,
                'description_font' => $template->description_font,
                'description_font_size' => $template->description_font_size,
                'category' => $template->category,
                'is_premium' => (bool) $template->is_premium,
                'price' => $template->price,
                'original_price' => $template->original_price,
                'discount' => $template->discount,
                'preview_url' => $template->preview_url,
                'thumbnail_url' => $template->thumbnail_url,
                'features' => $template->features,
                'colors' => $template->colors,
                'fonts' => $template->fonts,
                'title_font' => $template->title_font,
                'font_size' => $template->font_size,
                'layout' => $template->layout,
                'hide_header' => $template->hide_header,
                'hide_footer' => $template->hide_footer,
                'hide_header' => (bool) $template->hide_header,
                'hide_footer' => (bool) $template->hide_footer,
                'profile_cover' => $template->profile_cover,
                'profile_image' => $template->profile_image,
                'profile_style' => $template->profile_style,
                'profile_shape' => $template->profile_shape,
                'profile_border' => $template->profile_border,
                'profile_size' => $template->profile_size,
                'card_height' => $template->card_height,
                'card_width' => $template->card_width,
                'card_background' => $template->card_background,
                'social_style' => $template->social_style,
                'connect_style' => $template->connect_style,
                'tags' => $template->tags,
                'is_popular' => (bool) $template->is_popular,
                'is_new' => (bool) $template->is_new,
                'downloads' => $template->downloads,
                'is_hidden' => (bool) $template->is_hidden,
                'created_at' => $template->created_at->toDateString(),
                'updated_at' => $template->updated_at->toDateString(),
            ];
        });

        return response()->json($templates->values()->all());
    }

    public function show($slug)
    {
        $template = Template::where('slug', $slug)->first();

        if (!$template) {
            return response()->json(['message' => 'Template not found'], 404);
        }

        return response()->json($template);
    }

    // Update the validation in your Laravel TemplateController

    public function update(Request $request, $id)
    {
        $template = Template::find($id);

        if (!$template) {
            return response()->json(['message' => 'Template not found'], 404);
        }

        $data = $request->all();

        // Decode JSON strings if passed as string
        foreach (['features', 'colors', 'fonts', 'tags'] as $field) {
            if (isset($data[$field]) && is_string($data[$field])) {
                $decoded = json_decode($data[$field], true);
                if (json_last_error() === JSON_ERROR_NONE) {
                    $data[$field] = $decoded;
                }
            }
        }

        // Convert string numbers to integers
        $integerFields = ['description_font_size', 'font_size', 'profile_border', 'profile_size', 'card_height', 'card_width', 'downloads'];
        foreach ($integerFields as $field) {
            if (isset($data[$field])) {
                $data[$field] = (int) $data[$field];
            }
        }

        // Convert string numbers to floats
        $floatFields = ['price', 'original_price', 'discount'];
        foreach ($floatFields as $field) {
            if (isset($data[$field])) {
                $data[$field] = (float) $data[$field];
            }
        }

        // Convert string booleans to actual booleans
        $booleanFields = ['hide_header', 'hide_footer', 'is_premium', 'is_popular', 'is_new', 'is_hidden'];
        foreach ($booleanFields as $field) {
            if (isset($data[$field])) {
                $data[$field] = filter_var($data[$field], FILTER_VALIDATE_BOOLEAN);
            }
        }

        $validated = validator($data, [
            'slug' => 'sometimes|string|unique:templates,slug,' . $template->id,
            'name' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'description_font' => 'nullable|string',
            'description_font_size' => 'nullable|integer',
            'description_background' => 'nullable|string',
            'category' => 'nullable|string',
            'is_premium' => 'boolean',
            'price' => 'nullable|numeric',
            'original_price' => 'nullable|numeric',
            'discount' => 'nullable|numeric',
            'preview_url' => 'nullable|string',
            'thumbnail_url' => 'nullable|string',
            'features' => 'nullable|array',
            'colors' => 'nullable|array',
            'fonts' => 'nullable|array',
            'title_font' => 'nullable|string',
            'font_size' => 'nullable|integer',
            'layout' => 'nullable|string',
            'hide_header' => 'boolean',
            'hide_footer' => 'boolean',
            'profile_cover' => 'nullable|string',
            'profile_image' => 'nullable|string',
            'profile_style' => 'nullable|string',
            'profile_shape' => 'nullable|string',
            'profile_border' => 'nullable|integer',
            'profile_size' => 'nullable|integer',
            'card_height' => 'nullable|integer',
            'card_width' => 'nullable|integer',
            'card_background' => 'nullable|max:2048',
            'social_style' => 'nullable|string',
            'connect_style' => 'nullable|string',
            'tags' => 'nullable|array',
            'is_popular' => 'boolean',
            'is_new' => 'boolean',
            'downloads' => 'nullable|integer',
            'is_hidden' => 'boolean',
        ])->validate();

        // Force category to premium if is_premium is true
        if (isset($validated['is_premium']) && $validated['is_premium']) {
            $validated['category'] = 'premium';
        }
        

        $template->update($validated);

        return response()->json([
            'message' => 'Template updated successfully',
            'template' => $template,
        ]);
    }

    public function toggleHidden($id)
    {
        $template = Template::findOrFail($id);
        $template->is_hidden = !$template->is_hidden;
        $template->save();

        return response()->json([
            'success' => true,
            'is_hidden' => $template->is_hidden
        ]);
    }

    public function store(Request $request)
    {
        $data = $request->all();

        // Decode JSON strings if needed
        foreach (['features', 'colors', 'fonts', 'tags'] as $field) {
            if (isset($data[$field]) && is_string($data[$field])) {
                $decoded = json_decode($data[$field], true);
                if (json_last_error() === JSON_ERROR_NONE) {
                    $data[$field] = $decoded;
                }
            }
        }

        $validated = validator($data, [
            'slug' => 'required|string|unique:templates,slug',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'description_font' => 'nullable|string',
            'description_font_size' => 'nullable|integer',
            'category' => 'nullable|string',
            'is_premium' => 'boolean',
            'price' => 'nullable|numeric',
            'original_price' => 'nullable|numeric',
            'discount' => 'nullable|numeric',
            'preview_url' => 'nullable|string',
            'thumbnail_url' => 'nullable|string',
            'features' => 'nullable|array',
            'colors' => 'nullable|array',
            'fonts' => 'nullable|array',
            'title_font' => 'nullable|string',
            'font_size' => 'nullable|integer',
            'layout' => 'nullable|string',
            'hide_header' => 'boolean',
            'hide_footer' => 'boolean',
            'profile_cover' => 'nullable|string',
            'profile_image' => 'nullable|string',
            'profile_style' => 'nullable|string',
            'profile_shape' => 'nullable|string',
            'profile_border' => 'nullable|integer',
            'profile_size' => 'nullable|integer',
            'card_height' => 'nullable|integer',
            'card_width' => 'nullable|integer',
            'card_background' => 'nullable|string',
            'social_style' => 'nullable|string',
            'connect_style' => 'nullable|string',
            'tags' => 'nullable|array',
            'is_popular' => 'boolean',
            'is_new' => 'boolean',
            'downloads' => 'nullable|integer',
            'is_hidden' => 'boolean',
        ])->validate();

        $template = Template::create($validated);

        return response()->json([
            'message' => 'Template created successfully',
            'template' => $template,
        ], 201);
    }

    public function showById($id)
    {
        $template = Template::find($id);

        if (!$template) {
            return response()->json(['message' => 'Template not found'], 404);
        }

        return response()->json($template);
    }

    public function checkSlug($slug)
    {
        $exists = Template::where('slug', $slug)->exists();

        return response()->json([
            'exists' => $exists
        ]);
    }

    public function destroy($id)
    {
        $template = Template::find($id);

        if (!$template) {
            return response()->json(['message' => 'Template not found'], 404);
        }

        // Delete associated files
        try {
            if ($template->preview_url && Storage::exists($template->preview_url)) {
                Storage::delete($template->preview_url);
            }
            if ($template->thumbnail_url && Storage::exists($template->thumbnail_url)) {
                Storage::delete($template->thumbnail_url);
            }
            if ($template->profile_cover && Storage::exists($template->profile_cover)) {
                Storage::delete($template->profile_cover);
            }
            if ($template->profile_image && Storage::exists($template->profile_image)) {
                Storage::delete($template->profile_image);
            }
        } catch (\Exception $e) {
            \Log::warning('Failed to delete template files: ' . $e->getMessage());
        }

        $template->delete();

        return response()->json([
            'message' => 'Template deleted successfully'
        ]);
    }
}


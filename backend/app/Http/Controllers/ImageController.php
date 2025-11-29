<?php

namespace App\Http\Controllers;

use App\Models\Image;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ImageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Image::where('user_id', Auth::user()->id)->orderByDesc('id')->get()->toResourceCollection();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
			'image' => 'required|file|image|mimes:jpeg,png,jpg',
			'label' => 'nullable|string|max:255',
		]);

		$path = $request->file('image')->store('images', 'public');
		$image = Image::create([
			'path' => $path,
			'label' => $request->label,
			'user_id' => Auth::user()->id,
		]);

		return response($image, 201);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Image $image)
    {
        $image->delete();

		return response(null, 204);
    }
}

<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {

        return Inertia::render('dashboard',[
            'notifications' => auth()->guard()->user()->unreadNotifications
        ]);
    }
}

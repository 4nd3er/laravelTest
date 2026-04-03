<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Test;
use Illuminate\Http\Request;
use Inertia\Inertia;

class TestController extends Controller {

    private function getTestById($id) {
        return Test::all()->findOrFail($id);
    }
    
    public function test($id) {
        return Inertia::render('test', [
            'test' => $this->getTestById($id)
        ]);
    }

    public function edit($id) {
        return Inertia::render('testEdit', [
            'test' => $this->getTestById($id)
        ]);
    }
    
    public function update($id, Request $request) {
        $test = $this->getTestById($id);
        $test->name = $request->input('name');
        $test->save();

        return redirect('/test');
    }

    public function delete($id) {
        $test = $this->getTestById($id);
        $test->delete();

        return redirect('/test');
    }

    public function store(Request $request) {
        $name = $request->input('name');

        Test::create(['name' => $name]);

        return redirect('/test');
    }

    public function showAll() {
        return Inertia::render('testIndex', [
            "tests" => Test::all()
        ]);
    }

    public function index() {}
};
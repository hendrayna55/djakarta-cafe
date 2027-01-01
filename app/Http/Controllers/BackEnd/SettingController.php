<?php

namespace App\Http\Controllers\BackEnd;

use App\Http\Controllers\Controller;
use App\Support\AppSettings;
use App\Support\Uploads;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function application(): Response
    {
        $groups = [];

        $richTextCodes = AppSettings::richTextCodes();

        foreach (AppSettings::groups() as $title => $fields) {
            $groups[] = [
                'title' => $title,
                'fields' => array_map(
                    fn (array $field) => array_diff_key(
                        in_array($field['name'], $richTextCodes, true)
                            ? [...$field, 'type' => 'richtext']
                            : $field,
                        ['rules' => null, 'default' => null],
                    ),
                    $fields,
                ),
            ];
        }

        return Inertia::render('Portal/Settings/Application', [
            'groups' => $groups,
            'values' => AppSettings::values(),
        ]);
    }

    public function updateApplication(Request $request): RedirectResponse
    {
        $fields = AppSettings::fields();
        $rules = array_column($fields, 'rules', 'name');

        // Tag HTML ikut terhitung, jadi batas panjang teks berformat dibuat lebih longgar
        foreach (AppSettings::richTextCodes() as $code) {
            $rules[$code] = ['nullable', 'string', 'max:20000'];
        }

        $data = $request->validate($rules);

        foreach ($fields as ['name' => $name, 'type' => $type]) {
            if ($type === 'image') {
                if ($request->hasFile($name)) {
                    // Gambar lama tidak dihapus karena masih dirujuk riwayat perubahan
                    AppSettings::save($name, Uploads::store($request->file($name), 'branding'), $request->user()->id);
                }
            } elseif (array_key_exists($name, $data)) {
                AppSettings::save($name, (string) $data[$name], $request->user()->id);
            }
        }

        return back();
    }

    public function account(Request $request): Response
    {
        return Inertia::render('Portal/Settings/Account', [
            'hasPassword' => $request->user()->hasPassword(),
        ]);
    }
}

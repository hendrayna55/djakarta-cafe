<?php

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Inertia\Testing\AssertableInertia;

function account(int $role, array $attributes = []): User
{
    return User::factory()->create(['role' => $role, ...$attributes]);
}

test('each role only opens the user menus below it', function (int $role, array $allowed) {
    $this->actingAs(account($role));

    foreach (['admins' => 2, 'staff' => 3, 'members' => 4] as $menu => $target) {
        $this->get(route("portal.users.$menu.index"))
            ->assertStatus(in_array($target, $allowed) ? 200 : 403);
    }
})->with([
    'superadmin' => [1, [2, 3, 4]],
    'admin' => [2, [3, 4]],
    'staff' => [3, [4]],
    'member' => [4, []],
]);

test('a menu only lists and changes accounts of its own role', function () {
    $superadmin = account(1);
    $admin = account(2);
    $member = account(4);

    $this->actingAs($admin)
        ->get(route('portal.users.members.index'))
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->has('records', 1)
            ->where('records.0.id', $member->id));

    $payload = ['first_name' => 'X', 'username' => 'x-user', 'email' => 'x@example.com'];

    foreach ([$superadmin, $admin] as $target) {
        $this->put(route('portal.users.members.update', $target->id), $payload)->assertNotFound();
        $this->delete(route('portal.users.members.destroy', $target->id))->assertNotFound();
    }
});

test('a manager can create, update, and delete an account', function () {
    $this->actingAs(account(2));

    $data = ['first_name' => 'Sari', 'last_name' => '', 'username' => 'sari', 'email' => 'sari@example.com'];

    $this->post(route('portal.users.staff.store'), [...$data, 'role' => 1, 'password' => 'diabaikan-saja'])
        ->assertSessionHasNoErrors();

    $staff = User::where('username', 'sari')->firstOrFail();

    expect((int) $staff->role)->toBe(3)
        ->and($staff->email_verified_at)->not->toBeNull()
        ->and(Hash::check(User::DEFAULT_PASSWORD, $staff->password))->toBeTrue();

    $this->put(route('portal.users.staff.update', $staff->id), [...$data, 'first_name' => 'Sarah', 'password' => ''])
        ->assertSessionHasNoErrors();

    $staff->refresh();

    expect($staff->first_name)->toBe('Sarah')
        ->and(Hash::check(User::DEFAULT_PASSWORD, $staff->password))->toBeTrue();

    $this->delete(route('portal.users.staff.destroy', $staff->id));

    $this->assertSoftDeleted($staff);
});

test('adding a deleted email reactivates that account with the default password', function () {
    $this->actingAs(account(2));
    $old = account(4, ['email' => 'lama@example.com', 'username' => 'lama']);
    $old->delete();

    $this->post(route('portal.users.staff.store'), [
        'first_name' => 'Baru',
        'username' => 'lama',
        'email' => 'lama@example.com',
    ])->assertSessionHasNoErrors();

    $old->refresh();

    expect($old->trashed())->toBeFalse()
        ->and($old->deleted_by)->toBeNull()
        ->and($old->first_name)->toBe('Baru')
        ->and((int) $old->role)->toBe(3)
        ->and(Hash::check(User::DEFAULT_PASSWORD, $old->password))->toBeTrue()
        ->and(User::withTrashed()->where('email', 'lama@example.com')->count())->toBe(1);
});

test('a deleted account above the viewer cannot be reactivated', function () {
    $this->actingAs(account(3));
    $admin = account(2, ['email' => 'admin@example.com']);
    $admin->delete();

    $this->post(route('portal.users.members.store'), [
        'first_name' => 'X',
        'username' => 'x-user',
        'email' => 'admin@example.com',
    ])->assertSessionHasErrors('email');

    $this->assertSoftDeleted($admin);
});

test('data history hides accounts the viewer cannot manage', function () {
    account(1);
    $admin = account(2);
    $member = account(4);

    $this->actingAs($admin)
        ->get(route('portal.data-histories.index', ['table' => 'users']))
        ->assertInertia(fn (AssertableInertia $page) => $page
            ->where('histories.data', fn ($rows) => collect($rows)->pluck('recordId')->sort()->values()->all()
                === [$admin->id, $member->id]));
});

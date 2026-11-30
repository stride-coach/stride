begin;

create extension if not exists pgtap with schema extensions;

select plan(9);

insert into auth.users (id, aud, role, email) values
  ('a7190000-0000-4000-8000-0000000000a1', 'authenticated', 'authenticated', 'rebase-a@example.com');

insert into public.training_plans (id, user_id, title, starts_on, ends_on, active_version, time_zone)
values
  ('57190000-0000-4000-8000-0000000000a1', 'a7190000-0000-4000-8000-0000000000a1', 'Plan',
    current_date, current_date + 70, 3, 'Europe/Paris');

insert into public.plan_versions (plan_id, version, user_id, created_by, effective_from, confidence, content_hash)
values ('57190000-0000-4000-8000-0000000000a1', 3, 'a7190000-0000-4000-8000-0000000000a1',
  'coach', current_date, '{"level": "normal", "reasons": []}', 'hash');

insert into public.plan_proposals (
  id, user_id, plan_id, base_version, scope, origin, requested_by, status, title, operations,
  target_keys
)
values
  ('57191000-0000-4000-8000-000000000001', 'a7190000-0000-4000-8000-0000000000a1',
    '57190000-0000-4000-8000-0000000000a1', 2, 'session', 'training', 'system', 'accepted',
    'Réécriture', '[]', array['s-1']),
  ('57191000-0000-4000-8000-000000000002', 'a7190000-0000-4000-8000-0000000000a1',
    '57190000-0000-4000-8000-0000000000a1', 2, 'session', 'race', 'system', 'accepted',
    'Course', '[]', array['s-2']),
  ('57191000-0000-4000-8000-000000000003', 'a7190000-0000-4000-8000-0000000000a1',
    '57190000-0000-4000-8000-0000000000a1', 9, 'session', 'race', 'system', 'accepted',
    'Future', '[]', array['s-3']);

create function pg_temp.act_as(p_user uuid)
returns void
language sql
as $$
  select set_config('request.jwt.claims', json_build_object('sub', p_user, 'role', 'authenticated')::text, true);
  set local role authenticated;
$$;

create function pg_temp.empty_changeset()
returns jsonb
language sql
as $$
  select '{"plan": null, "blocks": {"closed": [], "added": []}, "weeks": {"closed": [], "added": []}, "sessions": {"closed": [], "added": []}}'::jsonb;
$$;

select ok(
  has_function_privilege('authenticated', 'public.apply_accepted_plan_proposal(uuid, jsonb, integer)', 'execute')
    and not has_function_privilege('anon', 'public.apply_accepted_plan_proposal(uuid, jsonb, integer)', 'execute')
    and not has_function_privilege('service_role', 'public.apply_accepted_plan_proposal(uuid, jsonb, integer)', 'execute')
    and not has_function_privilege('authenticated', 'private.apply_plan_proposal(uuid, jsonb, integer)', 'execute'),
  'only athletes may call the rebasing apply RPC'
);

select pg_temp.act_as('a7190000-0000-4000-8000-0000000000a1');
select throws_ok(
  format($$select public.apply_accepted_plan_proposal('57191000-0000-4000-8000-000000000001', %L)$$,
    pg_temp.empty_changeset()),
  'PT409', 'stale_version', 'without a version, an older base version stays stale'
);
select throws_ok(
  format($$select public.apply_accepted_plan_proposal('57191000-0000-4000-8000-000000000001', %L, 2)$$,
    pg_temp.empty_changeset()),
  'PT409', 'stale_version', 'a changeset computed on an older version stays stale'
);
select is(
  public.apply_accepted_plan_proposal('57191000-0000-4000-8000-000000000001', pg_temp.empty_changeset(), 3),
  4, 'a changeset rebased on the active version is applied'
);
select throws_ok(
  format($$select public.apply_accepted_plan_proposal('57191000-0000-4000-8000-000000000002', %L, 3)$$,
    pg_temp.empty_changeset()),
  'PT409', 'stale_version', 'a changeset rebased on a version that moved on is stale'
);
select is(
  public.apply_accepted_plan_proposal('57191000-0000-4000-8000-000000000002', pg_temp.empty_changeset(), 4),
  5, 'a second proposal from the same base is applied once rebased'
);
select throws_ok(
  format($$select public.apply_accepted_plan_proposal('57191000-0000-4000-8000-000000000003', %L, 5)$$,
    pg_temp.empty_changeset()),
  'PT409', 'stale_version', 'a changeset cannot be applied on a version older than its base'
);
reset role;

select is(
  (select array_agg(status order by id) from public.plan_proposals
    where user_id = 'a7190000-0000-4000-8000-0000000000a1'),
  array['applied', 'applied', 'accepted'], 'both rebased proposals are applied'
);
select is(
  (select array_agg(source_proposal_id::text order by version) from public.plan_versions
    where plan_id = '57190000-0000-4000-8000-0000000000a1' and version > 3),
  array['57191000-0000-4000-8000-000000000001', '57191000-0000-4000-8000-000000000002'],
  'each rebased proposal produces its own version'
);

select * from finish();
rollback;

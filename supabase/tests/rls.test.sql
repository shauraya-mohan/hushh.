-- Run after stub-auth.sql and the migrations. Raises an exception on the first failed check.
\set ON_ERROR_STOP on
insert into auth.users (id) values ('11111111-1111-1111-1111-111111111111'), ('22222222-2222-2222-2222-222222222222');

set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);
insert into public.player_profiles (display_name, pronouns, onboarded) values ('Mika', 'she', true);
insert into public.story_saves (story_id, version, beat_id, act, scene, tension, connection, state, client_updated_at)
  values ('room-404', 2, 's06-b1', 2, 6, 34, 12, '{"version":2}', now());
insert into public.story_saves (story_id, version, beat_id, act, scene, tension, connection, state, client_updated_at)
  values ('room-404', 2, 's07-b1', 2, 7, 40, 15, '{"version":2}', now())
  on conflict (user_id, story_id) do update set beat_id = excluded.beat_id, tension = excluded.tension;
insert into public.story_completions (story_id, act, final_choice, tension, connection, completed_at)
  values ('room-404', 1, 'bold', 34, 3, '2026-12-18T10:00:00Z');
insert into public.story_completions (story_id, act, final_choice, tension, connection, completed_at)
  values ('room-404', 1, 'bold', 34, 3, '2026-12-18T10:00:00Z') on conflict do nothing;

do $$ begin
  if (select beat_id from public.story_saves) <> 's07-b1' then raise exception 'upsert did not update the save'; end if;
  if (select count(*) from public.story_completions) <> 1 then raise exception 'duplicate completion was stored'; end if;
end $$;

-- Player 2 sees nothing of player 1 and cannot write as player 1.
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);
do $$ begin
  if (select count(*) from public.player_profiles) <> 0 then raise exception 'player 2 can read player 1 profile'; end if;
  if (select count(*) from public.story_saves) <> 0 then raise exception 'player 2 can read player 1 save'; end if;
  if (select count(*) from public.story_completions) <> 0 then raise exception 'player 2 can read player 1 completions'; end if;
  update public.story_saves set tension = 99;
  delete from public.story_saves;
  begin
    insert into public.story_saves (user_id, story_id, version, beat_id, act, scene, tension, connection, state, client_updated_at)
      values ('11111111-1111-1111-1111-111111111111', 'room-404', 2, 's01-b1', 1, 1, 5, 5, '{}', now());
    raise exception 'player 2 wrote a save for player 1';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.story_saves (story_id, version, beat_id, act, scene, tension, connection, state, client_updated_at)
      values ('room-404', 2, 's01-b1', 1, 1, 500, 5, '{}', now());
    raise exception 'out-of-range tension was accepted';
  exception when check_violation then null;
  end;
end $$;

-- The anon role (no sign-in) has no access at all.
reset role;
set role anon;
do $$ begin
  begin
    perform 1 from public.story_saves;
    raise exception 'anon can read saves';
  exception when insufficient_privilege then null;
  end;
end $$;

reset role;
do $$ begin
  if (select tension from public.story_saves where user_id = '11111111-1111-1111-1111-111111111111') <> 40 then
    raise exception 'player 2 changed player 1 save';
  end if;
end $$;
select 'RLS checks passed' as result;

-- ============================================================================
-- TIỆM CHỮ NHỎ — SUPABASE DATABASE SCHEMA & ROW LEVEL SECURITY (RLS)
-- Hướng dẫn: Copy toàn bộ nội dung tệp này dán vào Supabase -> SQL Editor -> Run
-- Đảm bảo bảo mật tuyệt đối:
--   1. Học sinh CHỈ xem & sửa được dữ liệu của chính mình.
--   2. Học sinh KHÔNG thể xem tiến độ/điểm của học sinh khác (chặn ở mức DB).
--   3. Học sinh KHÔNG thể tự nâng quyền lên 'tutor'.
--   4. Chỉ tài khoản có role = 'tutor' mới xem được toàn bộ học sinh & mở Góc gia sư.
-- ============================================================================

-- 1. Bảng hồ sơ người dùng (Profiles)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null,
  role text not null default 'student' check (role in ('student', 'tutor')),
  created_at timestamptz not null default now()
);

-- 2. Bảng tiến độ học tập đồng bộ đa thiết bị (User Progress)
create table if not exists public.user_progress (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  completed_lessons jsonb not null default '[]'::jsonb,
  basics_done_sections jsonb not null default '[]'::jsonb,
  favorites jsonb not null default '[]'::jsonb,
  mistakes jsonb not null default '[]'::jsonb,
  notes jsonb not null default '[]'::jsonb,
  flashcard_mastered jsonb not null default '[]'::jsonb,
  prefs jsonb not null default '{"hanziScale":1,"toneColors":false}'::jsonb,
  last_visited_lesson int not null default 1,
  updated_at timestamptz not null default now()
);

-- 3. Bảng lịch sử làm bài kiểm tra & Speed Test (Test Results)
create table if not exists public.test_results (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  test_id text not null,
  title text not null,
  score int not null,
  total int not null,
  percent int not null,
  mode text not null default 'exam',
  created_at timestamptz not null default now()
);

create index if not exists idx_test_results_user_created
  on public.test_results (user_id, created_at desc);

-- 4. Hàm kiểm tra quyền Gia sư (SECURITY DEFINER tránh đệ quy RLS)
create or replace function public.is_tutor()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'tutor'
  );
$$;

-- 5. Trigger tự động tạo profile với role mặc định 'student' khi có người đăng ký mới
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(nullif(trim(new.raw_user_meta_data->>'full_name'), ''), split_part(new.email, '@', 1)),
    new.email,
    'student'
  )
  on conflict (id) do nothing;

  insert into public.user_progress (user_id)
  values (new.id)
  on conflict (user_id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 6. Cấp quyền bảng cho role authenticated (RLS sẽ lọc chặt từng dòng theo user/tutor)
grant usage on schema public to anon, authenticated;
grant select, update on public.profiles to authenticated;
grant select, insert, update on public.user_progress to authenticated;
grant select, insert on public.test_results to authenticated;
grant execute on function public.is_tutor() to authenticated;

-- 7. Bật Row Level Security (RLS) trên cả 3 bảng
alter table public.profiles enable row level security;
alter table public.user_progress enable row level security;
alter table public.test_results enable row level security;

-- === RLS POLICIES: PROFILES ===
drop policy if exists "profiles_select_own_or_tutor" on public.profiles;
create policy "profiles_select_own_or_tutor"
  on public.profiles for select
  using (auth.uid() = id or public.is_tutor());

drop policy if exists "profiles_update_own_no_role_change" on public.profiles;
create policy "profiles_update_own_no_role_change"
  on public.profiles for update
  using (auth.uid() = id)
  with check (
    auth.uid() = id
    and role = (select p.role from public.profiles p where p.id = auth.uid())
  );

-- === RLS POLICIES: USER_PROGRESS ===
drop policy if exists "progress_select_own_or_tutor" on public.user_progress;
create policy "progress_select_own_or_tutor"
  on public.user_progress for select
  using (auth.uid() = user_id or public.is_tutor());

drop policy if exists "progress_insert_own" on public.user_progress;
create policy "progress_insert_own"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "progress_update_own" on public.user_progress;
create policy "progress_update_own"
  on public.user_progress for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- === RLS POLICIES: TEST_RESULTS ===
drop policy if exists "tests_select_own_or_tutor" on public.test_results;
create policy "tests_select_own_or_tutor"
  on public.test_results for select
  using (auth.uid() = user_id or public.is_tutor());

drop policy if exists "tests_insert_own" on public.test_results;
create policy "tests_insert_own"
  on public.test_results for insert
  with check (auth.uid() = user_id);

-- 8. Bảng Quà thưởng Xu Mực & Lời khen từ Gia sư gửi Học sinh (Góc Tiệm Nhỏ)
create table if not exists public.tutor_gifts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  tutor_id uuid not null references public.profiles(id) on delete cascade,
  coins int not null check (coins > 0 and coins <= 500),
  message text not null default 'Gia sư tặng thưởng tinh thần chăm học!',
  claimed boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_tutor_gifts_student
  on public.tutor_gifts (student_id, claimed, created_at desc);

grant select, insert, update on public.tutor_gifts to authenticated;
alter table public.tutor_gifts enable row level security;

drop policy if exists "gifts_select_own_or_tutor" on public.tutor_gifts;
create policy "gifts_select_own_or_tutor"
  on public.tutor_gifts for select
  using (auth.uid() = student_id or public.is_tutor());

drop policy if exists "gifts_insert_tutor_only" on public.tutor_gifts;
create policy "gifts_insert_tutor_only"
  on public.tutor_gifts for insert
  with check (public.is_tutor() and auth.uid() = tutor_id);

drop policy if exists "gifts_claim_student_own" on public.tutor_gifts;
create policy "gifts_claim_student_own"
  on public.tutor_gifts for update
  using (auth.uid() = student_id)
  with check (auth.uid() = student_id);

-- ============================================================================
-- SAU KHI BẠN TẠO TÀI KHOẢN CỦA CHÍNH MÌNH TRÊN WEB, CHẠY CÂU LỆNH DƯỚI ĐÂY
-- (thay email của bạn vào) ĐỂ CẤP QUYỀN GIA SƯ:
--
--   update public.profiles
--   set role = 'tutor'
--   where email = 'email_gia_su_cua_ban@gmail.com';
-- ============================================================================

-- ============================================================================
-- 9. BẢNG GIAO BÀI KIỂM TRA ĐỊNH KỲ & BÀI NỘP 1 LẦN (ĐỢT 2)
-- ============================================================================
create table if not exists public.tutor_assignments (
  id uuid primary key default gen_random_uuid(),
  tutor_id uuid not null references public.profiles(id) on delete cascade,
  target_student_id uuid references public.profiles(id) on delete cascade, -- null = giao cho tất cả học sinh
  title text not null,
  lessons int[] not null default '{1,2,3}'::int[],
  categories text[] not null default '{vocab,pinyin,grammar,reading}'::text[],
  difficulty text not null default 'all' check (difficulty in ('all', 'easy', 'medium', 'hard')),
  question_count int not null default 10 check (question_count >= 1 and question_count <= 50),
  time_limit_minutes int not null default 10 check (time_limit_minutes >= 0 and time_limit_minutes <= 120),
  due_date date,
  questions_json jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists idx_tutor_assignments_created
  on public.tutor_assignments (created_at desc);

create table if not exists public.assignment_submissions (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.tutor_assignments(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  score int not null,
  total int not null,
  percent int not null,
  duration_sec int not null default 0,
  created_at timestamptz not null default now(),
  unique (assignment_id, student_id)
);

create index if not exists idx_assignment_subs_assignment
  on public.assignment_submissions (assignment_id, created_at desc);

grant select, insert, delete on public.tutor_assignments to authenticated;
grant select, insert on public.assignment_submissions to authenticated;

alter table public.tutor_assignments enable row level security;
alter table public.assignment_submissions enable row level security;

drop policy if exists "assignments_select_target_or_tutor" on public.tutor_assignments;
create policy "assignments_select_target_or_tutor"
  on public.tutor_assignments for select
  using (public.is_tutor() or target_student_id is null or target_student_id = auth.uid());

drop policy if exists "assignments_insert_tutor_only" on public.tutor_assignments;
create policy "assignments_insert_tutor_only"
  on public.tutor_assignments for insert
  with check (public.is_tutor() and auth.uid() = tutor_id);

drop policy if exists "assignments_delete_tutor_only" on public.tutor_assignments;
create policy "assignments_delete_tutor_only"
  on public.tutor_assignments for delete
  using (public.is_tutor());

drop policy if exists "submissions_select_own_or_tutor" on public.assignment_submissions;
create policy "submissions_select_own_or_tutor"
  on public.assignment_submissions for select
  using (auth.uid() = student_id or public.is_tutor());

drop policy if exists "submissions_insert_own_once" on public.assignment_submissions;
create policy "submissions_insert_own_once"
  on public.assignment_submissions for insert
  with check (auth.uid() = student_id);

-- ============================================================================
-- MỤC 10: HẠN NỘP KÈM GIỜ + LƯU BÀI LÀM CHI TIẾT / GHI ÂM + GIA SƯ CHẤM ĐIỂM
-- (Chạy 1 lần trong Supabase -> SQL Editor để lưu bài làm Nói/Dịch & gửi lại thông báo)
-- ============================================================================
alter table public.tutor_assignments
  alter column due_date type text using due_date::text;

alter table public.assignment_submissions
  add column if not exists answers_json jsonb not null default '[]'::jsonb,
  add column if not exists grading_status text not null default 'graded',
  add column if not exists tutor_feedback text;

grant update on public.assignment_submissions to authenticated;

drop policy if exists "submissions_update_tutor_only" on public.assignment_submissions;
create policy "submissions_update_tutor_only"
  on public.assignment_submissions for update
  using (public.is_tutor())
  with check (public.is_tutor());

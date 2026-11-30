-- ============================================================================
-- Law_BD Bangladesh - INSERT TEMPLATES
-- Copy-paste these queries in Supabase SQL Editor to add new data
-- ============================================================================


-- ============================================================================
-- ADD A NEW LAWYER
-- Replace all values between the quotes with the real data
-- ============================================================================
INSERT INTO public.lawyers (
    name, initials, gender, qualification, bar_council_no, court_level,
    association, specialties, experience_years, location, division, district,
    chamber_address, rating, reviews_count, fee_in_person, fee_video, fee_phone,
    fee_display, response_time, languages, verified, modes, available_slots,
    bio, success_rate, cases_handled, is_featured
) VALUES (
    'Barrister [Full Name Here]',                    -- name
    'AB',                                            -- initials (2 letters)
    'male',                                          -- gender: male / female
    'LL.B (Hons, Dhaka University) · LL.M',          -- qualification
    'BC/SC-XXXXX/20XX',                              -- bar_council_no
    'Supreme Court of Bangladesh (High Court Division)', -- court_level
    'Supreme Court Bar Association (SCBA)',           -- association
    '["Criminal Law", "Bail & Remand", "Civil Law"]'::jsonb, -- specialties (array)
    10,                                              -- experience_years
    'Dhaka',                                         -- location
    'Dhaka',                                         -- division (8 divisions)
    'Dhaka',                                         -- district (64 districts)
    'Chamber Address, Dhaka-1000',                   -- chamber_address
    5.0,                                             -- rating (1.0 to 5.0)
    0,                                               -- reviews_count
    2000,                                            -- fee_in_person (BDT)
    1500,                                            -- fee_video (BDT)
    500,                                             -- fee_phone (BDT)
    '৳1,500',                                        -- fee_display
    '< 1 hour',                                      -- response_time
    '["Bangla", "English"]'::jsonb,                  -- languages
    true,                                            -- verified (true/false)
    '["Video Consultation", "In-person Chamber", "Phone Call", "Chat"]'::jsonb,
    '["Today 4:00 PM", "Tomorrow 11:30 AM"]'::jsonb, -- available_slots
    'Bio text about this lawyer...',                 -- bio
    '95% Success Rate',                              -- success_rate
    '500+ Cases',                                    -- cases_handled
    false                                            -- is_featured (true for homepage)
);


-- ============================================================================
-- UPDATE AN EXISTING LAWYER
-- Change the id number and only update the fields you want
-- ============================================================================
UPDATE public.lawyers SET
    name            = 'Updated Name Here',
    fee_video       = 2000,
    fee_display     = '৳2,000',
    verified        = true,
    is_featured     = true,
    updated_at      = timezone('utc', now())
WHERE id = 1;  -- <-- Change this to the lawyer's ID


-- ============================================================================
-- ADD A NEW USER (CLIENT OR LAWYER ACCOUNT)
-- ============================================================================
INSERT INTO public.users (
    name, email, password_hash, role, phone, status, location
) VALUES (
    'Full Name Here',                        -- name
    'email@example.com',                     -- email (must be unique)
    'password_will_be_hashed_by_backend',    -- password_hash (leave as placeholder)
    'client',                                -- role: client / lawyer / admin
    '01XXXXXXXXX',                           -- phone
    'active',                                -- status: active / suspended
    'Dhaka, Bangladesh'                      -- location
);


-- ============================================================================
-- ADD A NEW LAW
-- ============================================================================
INSERT INTO public.laws (
    id, seq, title, bangla_title, category, category_label, category_bangla,
    act_no_year, tag, status, simple_summary, simple_summary_bn,
    key_provisions, penalties, keywords
) VALUES (
    'law-your-unique-id',                    -- id (kebab-case, must be unique)
    31,                                      -- seq (next number in sequence)
    'Law Title in English',                  -- title
    'বাংলায় আইনের নাম',                       -- bangla_title
    'criminal',                              -- category: constitutional/criminal/family/civil/commercial/property/cyber/labour
    'Criminal',                              -- category_label
    'ফৌজদারি আইন',                            -- category_bangla
    'Act No. XX of 20XX',                    -- act_no_year
    'Key Tag',                               -- tag
    'active',                                -- status: active / repealed / amended
    'Simple English summary of this law...',
    'বাংলায় সংক্ষিপ্ত বিবরণ...',
    '["Key provision 1", "Key provision 2"]'::jsonb,  -- key_provisions
    '["Penalty 1 - X years imprisonment", "Fine up to BDT XX"]'::jsonb,
    '["keyword1", "keyword2", "আইন"]'::jsonb  -- keywords for search
);


-- ============================================================================
-- ADD A NEW LEGAL TERM TO DICTIONARY
-- ============================================================================
INSERT INTO public.dictionary (
    term, bangla, category, citation, definition
) VALUES (
    'Legal Term in English',                 -- term
    'বাংলায় পরিভাষা',                         -- bangla
    'Criminal Law',                          -- category
    'Section X of Act Name',                 -- citation
    'Full definition of this legal term...'  -- definition
);


-- ============================================================================
-- ADD A NEW LEGAL TEMPLATE / CHECKLIST
-- ============================================================================
INSERT INTO public.checklists (
    id, title, bangla_title, category, format, description, content
) VALUES (
    'template-unique-id',                    -- id (must be unique)
    'Template Title in English',
    'বাংলায় টেমপ্লেটের নাম',
    'Cheque Dishonour',                      -- category
    'DOCX & PDF Printable',
    'Description of what this template is for...',
    'Full template content / legal draft text goes here...'
);


-- ============================================================================
-- ADD A NEW EMERGENCY HELPLINE
-- ============================================================================
INSERT INTO public.emergency_resources (
    title, bangla_title, number, timing, description, category
) VALUES (
    'Helpline Name in English',
    'হেল্পলাইনের বাংলা নাম',
    '16XXX',                                 -- phone number
    '24/7 Toll Free',                        -- timing
    'Description of what this helpline provides...',
    'Legal Aid'                              -- category: Legal Aid / Police / Women Rights / Child Protection
);


-- ============================================================================
-- SAVE / BOOKMARK A LAWYER OR LAW FOR A USER
-- ============================================================================
INSERT INTO public.saved_items (user_id, item_type, item_id)
VALUES (
    1,          -- user_id (from users table)
    'lawyer',   -- item_type: 'lawyer' / 'law' / 'article' / 'checklist'
    '42'        -- item_id (lawyer's id as text, or law's string id)
)
ON CONFLICT (user_id, item_type, item_id) DO NOTHING;  -- prevents duplicate saves


-- ============================================================================
-- DELETE A BOOKMARK
-- ============================================================================
DELETE FROM public.saved_items
WHERE user_id = 1 AND item_type = 'lawyer' AND item_id = '42';


-- ============================================================================
-- ADD AN AI CHAT MESSAGE TO HISTORY
-- (Normally done automatically by the backend, but can be inserted manually)
-- ============================================================================
INSERT INTO public.ai_chat_history (
    user_id, session_id, role, message, language, metadata
) VALUES (
    1,                                              -- user_id
    'session-uuid-here',                            -- session_id (UUID)
    'user',                                         -- role: user / assistant / system
    'What are my rights under the Land Crime Act?', -- message
    'en',                                           -- language: en / bn
    '{}'::jsonb                                     -- metadata (optional)
);


-- ============================================================================
-- READ QUERIES - USEFUL FOR CHECKING DATA
-- ============================================================================

-- Get all lawyers in a specific district:
SELECT id, name, district, court_level, rating, fee_display
FROM public.lawyers
WHERE district = 'Dhaka'
ORDER BY rating DESC;

-- Get all bookmarked lawyers for a user:
SELECT l.id, l.name, l.district, l.fee_display
FROM public.saved_items s
JOIN public.lawyers l ON l.id::text = s.item_id
WHERE s.user_id = 1 AND s.item_type = 'lawyer';

-- Get AI chat history for a user:
SELECT session_id, role, message, created_at
FROM public.ai_chat_history
WHERE user_id = 1
ORDER BY created_at DESC
LIMIT 50;

-- Get cases for a client:
SELECT id, title, status, court_name, next_hearing_date
FROM public.cases
WHERE client_id = 1
ORDER BY created_at DESC;

-- Count records in every table:
SELECT
    'users'              AS tbl, COUNT(*) AS total FROM public.users UNION ALL
    SELECT 'lawyers',    COUNT(*) FROM public.lawyers UNION ALL
    SELECT 'laws',       COUNT(*) FROM public.laws UNION ALL
    SELECT 'appointments',COUNT(*) FROM public.appointments UNION ALL
    SELECT 'messages',   COUNT(*) FROM public.messages UNION ALL
    SELECT 'cases',      COUNT(*) FROM public.cases UNION ALL
    SELECT 'reviews',    COUNT(*) FROM public.reviews UNION ALL
    SELECT 'saved_items',COUNT(*) FROM public.saved_items UNION ALL
    SELECT 'ai_chat',    COUNT(*) FROM public.ai_chat_history UNION ALL
    SELECT 'dictionary', COUNT(*) FROM public.dictionary UNION ALL
    SELECT 'checklists', COUNT(*) FROM public.checklists UNION ALL
    SELECT 'emergency',  COUNT(*) FROM public.emergency_resources UNION ALL
    SELECT 'articles',   COUNT(*) FROM public.articles UNION ALL
    SELECT 'audit_logs', COUNT(*) FROM public.audit_logs
ORDER BY tbl;

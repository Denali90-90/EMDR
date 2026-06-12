-- ══════════════════════════════════════════════════
-- THERAPISTS
-- ══════════════════════════════════════════════════
CREATE TABLE therapists (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_user_id   TEXT NOT NULL UNIQUE,
  full_name       TEXT,
  email           TEXT,
  license_type    TEXT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE therapists ENABLE ROW LEVEL SECURITY;

CREATE POLICY "therapist_own_row" ON therapists
  FOR ALL USING (auth.uid()::TEXT = clerk_user_id);

-- ══════════════════════════════════════════════════
-- CLIENTS
-- ══════════════════════════════════════════════════
CREATE TABLE clients (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  therapist_id        UUID REFERENCES therapists(id) ON DELETE CASCADE,
  full_name           TEXT NOT NULL,
  date_of_birth       DATE,
  is_pediatric        BOOLEAN GENERATED ALWAYS AS (
                        date_of_birth IS NOT NULL AND
                        EXTRACT(YEAR FROM AGE(date_of_birth)) < 18
                      ) STORED,
  general_notes       TEXT,
  preferred_protocol  UUID,
  created_at          TIMESTAMPTZ DEFAULT NOW(),
  updated_at          TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE clients ENABLE ROW LEVEL SECURITY;

CREATE POLICY "therapist_owns_clients" ON clients
  FOR ALL USING (
    therapist_id IN (
      SELECT id FROM therapists WHERE clerk_user_id = auth.uid()::TEXT
    )
  );

-- ══════════════════════════════════════════════════
-- PROTOCOLS
-- ══════════════════════════════════════════════════
CREATE TABLE protocols (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  therapist_id    UUID REFERENCES therapists(id) ON DELETE CASCADE,
  is_system       BOOLEAN DEFAULT FALSE,
  name            TEXT NOT NULL,
  description     TEXT,
  config          JSONB NOT NULL,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE protocols ENABLE ROW LEVEL SECURITY;

CREATE POLICY "therapist_or_system_protocols" ON protocols
  FOR SELECT USING (
    is_system = TRUE
    OR therapist_id IN (
      SELECT id FROM therapists WHERE clerk_user_id = auth.uid()::TEXT
    )
  );

CREATE POLICY "therapist_manages_own_protocols" ON protocols
  FOR INSERT OR UPDATE OR DELETE USING (
    therapist_id IN (
      SELECT id FROM therapists WHERE clerk_user_id = auth.uid()::TEXT
    )
  );

-- Add FK to clients.preferred_protocol
ALTER TABLE clients
  ADD CONSTRAINT fk_preferred_protocol
  FOREIGN KEY (preferred_protocol) REFERENCES protocols(id) ON DELETE SET NULL;

-- ══════════════════════════════════════════════════
-- SESSIONS
-- ══════════════════════════════════════════════════
CREATE TABLE sessions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  therapist_id    UUID REFERENCES therapists(id) ON DELETE CASCADE,
  client_id       UUID REFERENCES clients(id) ON DELETE SET NULL,
  protocol_id     UUID REFERENCES protocols(id) ON DELETE SET NULL,
  mode            TEXT NOT NULL DEFAULT 'single',
  status          TEXT NOT NULL DEFAULT 'pending',
  session_code    TEXT UNIQUE,
  protocol_snapshot JSONB,
  started_at      TIMESTAMPTZ,
  ended_at        TIMESTAMPTZ,
  duration_seconds INT GENERATED ALWAYS AS (
    CASE WHEN started_at IS NOT NULL AND ended_at IS NOT NULL
    THEN EXTRACT(EPOCH FROM (ended_at - started_at))::INT
    ELSE NULL END
  ) STORED,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_sessions_code   ON sessions (session_code) WHERE session_code IS NOT NULL;
CREATE INDEX idx_sessions_client ON sessions (client_id);

ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "therapist_owns_sessions" ON sessions
  FOR ALL USING (
    therapist_id IN (
      SELECT id FROM therapists WHERE clerk_user_id = auth.uid()::TEXT
    )
  );

CREATE POLICY "client_join_by_code" ON sessions
  FOR SELECT USING (
    session_code IS NOT NULL
    AND status IN ('pending', 'active', 'paused')
  );

-- ══════════════════════════════════════════════════
-- SESSION EVENTS
-- ══════════════════════════════════════════════════
CREATE TABLE session_events (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id      UUID REFERENCES sessions(id) ON DELETE CASCADE,
  event_type      TEXT NOT NULL,
  payload         JSONB,
  offset_seconds  INT,
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_events_session ON session_events (session_id, created_at);

ALTER TABLE session_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "therapist_reads_events" ON session_events
  FOR ALL USING (
    session_id IN (
      SELECT id FROM sessions
      WHERE therapist_id IN (
        SELECT id FROM therapists WHERE clerk_user_id = auth.uid()::TEXT
      )
    )
  );

-- ══════════════════════════════════════════════════
-- MEDIA ASSETS
-- ══════════════════════════════════════════════════
CREATE TABLE media_assets (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  therapist_id    UUID REFERENCES therapists(id) ON DELETE CASCADE,
  is_system       BOOLEAN DEFAULT FALSE,
  category        TEXT NOT NULL,
  asset_type      TEXT NOT NULL,
  label           TEXT,
  blob_url        TEXT NOT NULL,
  age_appropriate TEXT NOT NULL DEFAULT 'all',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "therapist_or_system_assets" ON media_assets
  FOR SELECT USING (
    is_system = TRUE
    OR therapist_id IN (
      SELECT id FROM therapists WHERE clerk_user_id = auth.uid()::TEXT
    )
  );

CREATE POLICY "therapist_manages_own_assets" ON media_assets
  FOR INSERT OR UPDATE OR DELETE USING (
    therapist_id IN (
      SELECT id FROM therapists WHERE clerk_user_id = auth.uid()::TEXT
    )
  );

-- ══════════════════════════════════════════════════
-- SYSTEM PROTOCOL SEEDS
-- ══════════════════════════════════════════════════
INSERT INTO protocols (therapist_id, is_system, name, description, config) VALUES
(NULL, TRUE, 'Standard Adult', 'Default EMDR protocol for adult clients', '{
  "visual_mode": "moving_dot",
  "speed_hz": 1.5,
  "audio_enabled": true,
  "audio_tone_hz_left": 440,
  "audio_tone_hz_right": 440,
  "audio_volume": 0.6,
  "dot_color": "#3b82f6",
  "dot_size": "medium",
  "flash_color": "#ffffff",
  "image_category": "neutral",
  "custom_image_ids": []
}'::jsonb),

(NULL, TRUE, 'Pediatric Calm', 'Gentle protocol for children — slower speed, happy images', '{
  "visual_mode": "image_sequence",
  "speed_hz": 0.8,
  "audio_enabled": false,
  "audio_tone_hz_left": 330,
  "audio_tone_hz_right": 330,
  "audio_volume": 0.4,
  "dot_color": "#22c55e",
  "dot_size": "large",
  "flash_color": "#fef9c3",
  "image_category": "happy_kids",
  "custom_image_ids": []
}'::jsonb),

(NULL, TRUE, 'Intense Trauma Work', 'Faster BLS for acute trauma processing', '{
  "visual_mode": "moving_dot",
  "speed_hz": 2.5,
  "audio_enabled": true,
  "audio_tone_hz_left": 440,
  "audio_tone_hz_right": 440,
  "audio_volume": 0.8,
  "dot_color": "#ffffff",
  "dot_size": "small",
  "flash_color": "#ffffff",
  "image_category": "neutral",
  "custom_image_ids": []
}'::jsonb);

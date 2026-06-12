export type VisualMode = 'moving_dot' | 'side_flash' | 'image_sequence' | 'hand_tap';
export type SessionMode = 'single' | 'two_device';
export type SessionStatus = 'pending' | 'active' | 'paused' | 'ended';
export type EventType =
  | 'bls_start'
  | 'bls_stop'
  | 'bls_pause'
  | 'bls_resume'
  | 'config_change'
  | 'note'
  | 'sud_rating'
  | 'client_joined'
  | 'session_end';

export type BLSConfig = {
  visual_mode: VisualMode;
  speed_hz: number;
  audio_enabled: boolean;
  audio_tone_hz_left: number;
  audio_tone_hz_right: number;
  audio_volume: number;
  dot_color: string;
  dot_size: 'small' | 'medium' | 'large';
  flash_color: string;
  image_category: string;
  custom_image_ids: string[];
};

export type Therapist = {
  id: string;
  clerk_user_id: string;
  full_name: string | null;
  email: string | null;
  license_type: string | null;
  created_at: string;
};

export type Client = {
  id: string;
  therapist_id: string;
  full_name: string;
  date_of_birth: string | null;
  is_pediatric: boolean;
  general_notes: string | null;
  preferred_protocol: string | null;
  created_at: string;
};

export type Protocol = {
  id: string;
  therapist_id: string | null;
  is_system: boolean;
  name: string;
  description: string | null;
  config: BLSConfig;
  created_at: string;
};

export type Session = {
  id: string;
  therapist_id: string;
  client_id: string | null;
  protocol_id: string | null;
  mode: SessionMode;
  status: SessionStatus;
  session_code: string | null;
  protocol_snapshot: BLSConfig | null;
  started_at: string | null;
  ended_at: string | null;
  duration_seconds: number | null;
  created_at: string;
};

export type SessionEvent = {
  id: string;
  session_id: string;
  event_type: EventType;
  payload: Record<string, unknown> | null;
  offset_seconds: number;
  created_at: string;
};

export type MediaAsset = {
  id: string;
  therapist_id: string | null;
  is_system: boolean;
  category: string;
  asset_type: 'image' | 'audio';
  label: string | null;
  blob_url: string;
  age_appropriate: 'all' | 'adult_only' | 'pediatric_preferred';
  created_at: string;
};

-- **************** users *********
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    username VARCHAR(50) NOT NULL UNIQUE,

    email VARCHAR(255) NOT NULL UNIQUE,

    password_hash TEXT,

    google_id VARCHAR(255) UNIQUE,

    is_admin BOOLEAN NOT NULL DEFAULT FALSE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT valid_user_authentication
    CHECK (
        password_hash IS NOT NULL
        OR google_id IS NOT NULL
    )
);

--  ******************** videos *********************

CREATE TABLE IF NOT EXISTS videos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES users(id)
        ON DELETE CASCADE,

    youtube_video_id VARCHAR(11) NOT NULL,

    title TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT unique_user_video
        UNIQUE (user_id, youtube_video_id)
);

-- ********************* chats *****************
CREATE TABLE IF NOT EXISTS chat_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    user_id UUID NOT NULL
        REFERENCES users(id)
        ON DELETE CASCADE,

    video_id UUID NOT NULL
        REFERENCES videos(id)
        ON DELETE CASCADE,

    question TEXT NOT NULL,

    answer TEXT NOT NULL,

    sources JSONB NOT NULL DEFAULT '[]'::jsonb,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


CREATE TABLE transcript_assets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    youtube_video_id VARCHAR(11) NOT NULL UNIQUE,

    status VARCHAR(20) NOT NULL DEFAULT 'processing',

    total_chunks INTEGER,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT valid_transcript_status
        CHECK (status IN ('processing', 'completed', 'failed'))
);


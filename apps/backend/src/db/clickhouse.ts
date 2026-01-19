import { createClient } from "@clickhouse/client";
import { config } from "../config";

export const clickhouse = config.clickhouse.url
  ? createClient({
      url: config.clickhouse.url,
      username: config.clickhouse.user,
      password: config.clickhouse.password,
      database: config.clickhouse.database,
    })
  : null;

// ClickHouse schema for observations/reports
// Run these manually or via a migration tool

export const clickhouseSchema = `
-- Create database if not exists
CREATE DATABASE IF NOT EXISTS penguin_unistats;

-- Observations table: stores raw user-submitted data
CREATE TABLE IF NOT EXISTS penguin_unistats.observations (
  id UUID DEFAULT generateUUIDv4(),
  user_id String,
  game_server_id String,

  -- Observation metadata
  observed_at DateTime64(3),
  submitted_at DateTime64(3) DEFAULT now64(3),

  -- Observation data (flexible JSON for different game types)
  observation_type String,
  observation_data String, -- JSON string for flexibility

  -- Indexing
  INDEX idx_user_id user_id TYPE bloom_filter GRANULARITY 4,
  INDEX idx_game_server_id game_server_id TYPE bloom_filter GRANULARITY 4,
  INDEX idx_observation_type observation_type TYPE bloom_filter GRANULARITY 4
)
ENGINE = MergeTree()
PARTITION BY toYYYYMM(observed_at)
ORDER BY (game_server_id, observation_type, observed_at, id);

-- Aggregated stats materialized view (example for drop rates)
CREATE MATERIALIZED VIEW IF NOT EXISTS penguin_unistats.observation_stats_mv
ENGINE = SummingMergeTree()
PARTITION BY toYYYYMM(observed_at)
ORDER BY (game_server_id, observation_type, toDate(observed_at))
AS SELECT
  game_server_id,
  observation_type,
  toDate(observed_at) as observed_date,
  count() as observation_count,
  uniqExact(user_id) as unique_users
FROM penguin_unistats.observations
GROUP BY game_server_id, observation_type, toDate(observed_at);
`;

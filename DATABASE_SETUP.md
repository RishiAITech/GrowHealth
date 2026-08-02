# Database Setup Guide

## PostgreSQL Setup

### 1. Create Database

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE arogya_db;

-- Create user (optional, for production)
CREATE USER arogya_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE arogya_db TO arogya_user;
```

### 2. Database Configuration

Update `application.yml` or set environment variables:

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/arogya_db
    username: postgres
    password: your_password
```

### 3. Recommended Database Settings

For large-scale hospital data, consider:

```sql
-- Increase connection pool
ALTER SYSTEM SET max_connections = 200;

-- Optimize for large tables
ALTER SYSTEM SET shared_buffers = '256MB';
ALTER SYSTEM SET effective_cache_size = '1GB';
ALTER SYSTEM SET maintenance_work_mem = '64MB';
ALTER SYSTEM SET checkpoint_completion_target = 0.9;
ALTER SYSTEM SET wal_buffers = '16MB';
ALTER SYSTEM SET default_statistics_target = 100;
ALTER SYSTEM SET random_page_cost = 1.1;
ALTER SYSTEM SET effective_io_concurrency = 200;
ALTER SYSTEM SET work_mem = '4MB';
ALTER SYSTEM SET min_wal_size = '1GB';
ALTER SYSTEM SET max_wal_size = '4GB';

-- Reload configuration
SELECT pg_reload_conf();
```

### 4. Indexing Strategy

For large tables, create indexes on frequently queried columns:

```sql
-- Example indexes (adjust based on your schema)
CREATE INDEX idx_patients_name ON patients(name);
CREATE INDEX idx_patients_phone ON patients(phone);
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_patient_id ON appointments(patient_id);
CREATE INDEX idx_appointments_doctor_id ON appointments(doctor_id);
```

### 5. Partitioning (For Very Large Tables)

For tables with millions of records, consider partitioning:

```sql
-- Example: Partition appointments by date
CREATE TABLE appointments (
    id BIGSERIAL,
    appointment_date DATE NOT NULL,
    patient_id BIGINT,
    -- other columns
    PRIMARY KEY (id, appointment_date)
) PARTITION BY RANGE (appointment_date);

-- Create partitions
CREATE TABLE appointments_2024_q1 PARTITION OF appointments
    FOR VALUES FROM ('2024-01-01') TO ('2024-04-01');
    
CREATE TABLE appointments_2024_q2 PARTITION OF appointments
    FOR VALUES FROM ('2024-04-01') TO ('2024-07-01');
```

### 6. Backup Strategy

```bash
# Daily backup script
pg_dump -U postgres -d arogya_db -F c -b -v -f backup_$(date +%Y%m%d).dump

# Restore
pg_restore -U postgres -d arogya_db -v backup_20240101.dump
```

### 7. Monitoring

Monitor database performance:

```sql
-- Check active connections
SELECT count(*) FROM pg_stat_activity;

-- Check table sizes
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- Check slow queries
SELECT * FROM pg_stat_statements 
ORDER BY mean_exec_time DESC 
LIMIT 10;
```

## Redis Setup (Optional, for Caching)

### 1. Install Redis

**Windows:**
- Download from: https://github.com/microsoftarchive/redis/releases
- Or use WSL: `sudo apt-get install redis-server`

**Linux/Mac:**
```bash
sudo apt-get install redis-server  # Ubuntu/Debian
brew install redis                 # Mac
```

### 2. Start Redis

```bash
redis-server
```

### 3. Configure in Application

Redis is already configured in `application.yml`. Update if needed:

```yaml
spring:
  data:
    redis:
      host: localhost
      port: 6379
```

### 4. Test Redis Connection

```bash
redis-cli ping
# Should return: PONG
```

## Database Migration Strategy

### Using Flyway (Recommended)

1. Add Flyway dependency to `pom.xml`:
```xml
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-core</artifactId>
</dependency>
```

2. Create migration files in `src/main/resources/db/migration/`:
   - `V1__Initial_schema.sql`
   - `V2__Add_patient_table.sql`
   - etc.

3. Flyway will automatically run migrations on application startup.

### Manual Migration

For development, you can use:
- `spring.jpa.hibernate.ddl-auto: update` (not recommended for production)
- Or manually run SQL scripts

## Performance Tips

1. **Connection Pooling**: Already configured with HikariCP
2. **Query Optimization**: Use `EXPLAIN ANALYZE` for slow queries
3. **Caching**: Use Redis for frequently accessed data
4. **Read Replicas**: For production, set up read replicas for reporting
5. **Archiving**: Archive old records to separate tables/database


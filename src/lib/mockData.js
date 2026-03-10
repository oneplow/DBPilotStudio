// Mock data for the entire application

export const mockTables = [
  {
    name: 'users',
    schema: 'public',
    rowCount: 1247,
    size: '2.4 MB',
    columns: [
      { name: 'id', type: 'uuid', isPrimary: true, isNullable: false, defaultValue: 'gen_random_uuid()' },
      { name: 'email', type: 'varchar(255)', isPrimary: false, isNullable: false, defaultValue: null },
      { name: 'full_name', type: 'text', isPrimary: false, isNullable: true, defaultValue: null },
      { name: 'avatar_url', type: 'text', isPrimary: false, isNullable: true, defaultValue: null },
      { name: 'role', type: 'varchar(50)', isPrimary: false, isNullable: false, defaultValue: "'user'" },
      { name: 'is_active', type: 'boolean', isPrimary: false, isNullable: false, defaultValue: 'true' },
      { name: 'created_at', type: 'timestamptz', isPrimary: false, isNullable: false, defaultValue: 'now()' },
      { name: 'updated_at', type: 'timestamptz', isPrimary: false, isNullable: false, defaultValue: 'now()' },
    ],
    rows: [
      { id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', email: 'john@example.com', full_name: 'John Doe', avatar_url: null, role: 'admin', is_active: true, created_at: '2024-01-15T08:30:00Z', updated_at: '2024-03-01T14:22:00Z' },
      { id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901', email: 'jane@example.com', full_name: 'Jane Smith', avatar_url: null, role: 'user', is_active: true, created_at: '2024-01-20T10:15:00Z', updated_at: '2024-02-28T09:45:00Z' },
      { id: 'c3d4e5f6-a7b8-9012-cdef-123456789012', email: 'bob@example.com', full_name: 'Bob Wilson', avatar_url: null, role: 'user', is_active: false, created_at: '2024-02-01T16:00:00Z', updated_at: '2024-02-15T11:30:00Z' },
      { id: 'd4e5f6a7-b8c9-0123-defa-234567890123', email: 'alice@example.com', full_name: 'Alice Brown', avatar_url: null, role: 'moderator', is_active: true, created_at: '2024-02-10T09:20:00Z', updated_at: '2024-03-05T16:10:00Z' },
      { id: 'e5f6a7b8-c9d0-1234-efab-345678901234', email: 'charlie@example.com', full_name: 'Charlie Davis', avatar_url: null, role: 'user', is_active: true, created_at: '2024-02-15T13:45:00Z', updated_at: '2024-03-08T08:55:00Z' },
      { id: 'f6a7b8c9-d0e1-2345-fabc-456789012345', email: 'diana@example.com', full_name: 'Diana Evans', avatar_url: null, role: 'user', is_active: true, created_at: '2024-02-20T11:10:00Z', updated_at: '2024-03-09T15:30:00Z' },
      { id: '17a8b9c0-e1f2-3456-abcd-567890123456', email: 'frank@example.com', full_name: 'Frank Garcia', avatar_url: null, role: 'admin', is_active: true, created_at: '2024-03-01T07:00:00Z', updated_at: '2024-03-10T10:00:00Z' },
      { id: '28b9c0d1-f2a3-4567-bcde-678901234567', email: 'grace@example.com', full_name: 'Grace Harris', avatar_url: null, role: 'user', is_active: true, created_at: '2024-03-05T14:30:00Z', updated_at: '2024-03-10T12:00:00Z' },
    ],
  },
  {
    name: 'products',
    schema: 'public',
    rowCount: 856,
    size: '1.8 MB',
    columns: [
      { name: 'id', type: 'serial', isPrimary: true, isNullable: false, defaultValue: 'auto_increment' },
      { name: 'name', type: 'varchar(255)', isPrimary: false, isNullable: false, defaultValue: null },
      { name: 'description', type: 'text', isPrimary: false, isNullable: true, defaultValue: null },
      { name: 'price', type: 'decimal(10,2)', isPrimary: false, isNullable: false, defaultValue: '0.00' },
      { name: 'category', type: 'varchar(100)', isPrimary: false, isNullable: true, defaultValue: null },
      { name: 'stock', type: 'integer', isPrimary: false, isNullable: false, defaultValue: '0' },
      { name: 'is_published', type: 'boolean', isPrimary: false, isNullable: false, defaultValue: 'false' },
      { name: 'created_at', type: 'timestamptz', isPrimary: false, isNullable: false, defaultValue: 'now()' },
    ],
    rows: [
      { id: 1, name: 'Wireless Headphones', description: 'Premium noise-cancelling headphones', price: 299.99, category: 'Electronics', stock: 150, is_published: true, created_at: '2024-01-10T08:00:00Z' },
      { id: 2, name: 'Mechanical Keyboard', description: 'RGB mechanical keyboard with Cherry MX switches', price: 159.99, category: 'Electronics', stock: 85, is_published: true, created_at: '2024-01-12T10:30:00Z' },
      { id: 3, name: 'Ergonomic Mouse', description: 'Vertical ergonomic wireless mouse', price: 79.99, category: 'Electronics', stock: 200, is_published: true, created_at: '2024-01-15T14:00:00Z' },
      { id: 4, name: 'Standing Desk', description: 'Electric height-adjustable standing desk', price: 599.99, category: 'Furniture', stock: 30, is_published: true, created_at: '2024-01-20T09:00:00Z' },
      { id: 5, name: 'Monitor Arm', description: 'Dual monitor arm mount', price: 89.99, category: 'Accessories', stock: 120, is_published: false, created_at: '2024-02-01T11:00:00Z' },
      { id: 6, name: 'Webcam 4K', description: '4K USB webcam with auto-focus', price: 129.99, category: 'Electronics', stock: 65, is_published: true, created_at: '2024-02-05T13:00:00Z' },
    ],
  },
  {
    name: 'orders',
    schema: 'public',
    rowCount: 3421,
    size: '4.1 MB',
    columns: [
      { name: 'id', type: 'uuid', isPrimary: true, isNullable: false, defaultValue: 'gen_random_uuid()' },
      { name: 'user_id', type: 'uuid', isPrimary: false, isNullable: false, defaultValue: null, foreignKey: { table: 'users', column: 'id' } },
      { name: 'total_amount', type: 'decimal(10,2)', isPrimary: false, isNullable: false, defaultValue: null },
      { name: 'status', type: 'varchar(50)', isPrimary: false, isNullable: false, defaultValue: "'pending'" },
      { name: 'shipping_address', type: 'jsonb', isPrimary: false, isNullable: true, defaultValue: null },
      { name: 'created_at', type: 'timestamptz', isPrimary: false, isNullable: false, defaultValue: 'now()' },
    ],
    rows: [
      { id: 'ord-001', user_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', total_amount: 459.98, status: 'completed', shipping_address: '{"city":"Bangkok"}', created_at: '2024-03-01T10:00:00Z' },
      { id: 'ord-002', user_id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901', total_amount: 159.99, status: 'shipped', shipping_address: '{"city":"Chiang Mai"}', created_at: '2024-03-05T14:00:00Z' },
      { id: 'ord-003', user_id: 'c3d4e5f6-a7b8-9012-cdef-123456789012', total_amount: 689.98, status: 'pending', shipping_address: '{"city":"Phuket"}', created_at: '2024-03-08T09:30:00Z' },
      { id: 'ord-004', user_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', total_amount: 79.99, status: 'completed', shipping_address: '{"city":"Bangkok"}', created_at: '2024-03-09T16:00:00Z' },
      { id: 'ord-005', user_id: 'e5f6a7b8-c9d0-1234-efab-345678901234', total_amount: 299.99, status: 'processing', shipping_address: '{"city":"Pattaya"}', created_at: '2024-03-10T08:00:00Z' },
    ],
  },
  {
    name: 'order_items',
    schema: 'public',
    rowCount: 8543,
    size: '3.2 MB',
    columns: [
      { name: 'id', type: 'serial', isPrimary: true, isNullable: false, defaultValue: 'auto_increment' },
      { name: 'order_id', type: 'uuid', isPrimary: false, isNullable: false, defaultValue: null, foreignKey: { table: 'orders', column: 'id' } },
      { name: 'product_id', type: 'integer', isPrimary: false, isNullable: false, defaultValue: null, foreignKey: { table: 'products', column: 'id' } },
      { name: 'quantity', type: 'integer', isPrimary: false, isNullable: false, defaultValue: '1' },
      { name: 'unit_price', type: 'decimal(10,2)', isPrimary: false, isNullable: false, defaultValue: null },
    ],
    rows: [
      { id: 1, order_id: 'ord-001', product_id: 1, quantity: 1, unit_price: 299.99 },
      { id: 2, order_id: 'ord-001', product_id: 2, quantity: 1, unit_price: 159.99 },
      { id: 3, order_id: 'ord-002', product_id: 2, quantity: 1, unit_price: 159.99 },
      { id: 4, order_id: 'ord-003', product_id: 4, quantity: 1, unit_price: 599.99 },
      { id: 5, order_id: 'ord-003', product_id: 3, quantity: 1, unit_price: 89.99 },
    ],
  },
  {
    name: 'categories',
    schema: 'public',
    rowCount: 24,
    size: '48 KB',
    columns: [
      { name: 'id', type: 'serial', isPrimary: true, isNullable: false, defaultValue: 'auto_increment' },
      { name: 'name', type: 'varchar(100)', isPrimary: false, isNullable: false, defaultValue: null },
      { name: 'slug', type: 'varchar(100)', isPrimary: false, isNullable: false, defaultValue: null },
      { name: 'parent_id', type: 'integer', isPrimary: false, isNullable: true, defaultValue: null },
    ],
    rows: [
      { id: 1, name: 'Electronics', slug: 'electronics', parent_id: null },
      { id: 2, name: 'Furniture', slug: 'furniture', parent_id: null },
      { id: 3, name: 'Accessories', slug: 'accessories', parent_id: null },
      { id: 4, name: 'Audio', slug: 'audio', parent_id: 1 },
      { id: 5, name: 'Input Devices', slug: 'input-devices', parent_id: 1 },
    ],
  },
  {
    name: 'sessions',
    schema: 'auth',
    rowCount: 542,
    size: '890 KB',
    columns: [
      { name: 'id', type: 'uuid', isPrimary: true, isNullable: false, defaultValue: 'gen_random_uuid()' },
      { name: 'user_id', type: 'uuid', isPrimary: false, isNullable: false, defaultValue: null },
      { name: 'token', type: 'text', isPrimary: false, isNullable: false, defaultValue: null },
      { name: 'expires_at', type: 'timestamptz', isPrimary: false, isNullable: false, defaultValue: null },
      { name: 'created_at', type: 'timestamptz', isPrimary: false, isNullable: false, defaultValue: 'now()' },
    ],
    rows: [
      { id: 'sess-001', user_id: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890', token: 'eyJhbGciOiJIUzI1NiJ9...', expires_at: '2024-04-01T00:00:00Z', created_at: '2024-03-01T10:00:00Z' },
      { id: 'sess-002', user_id: 'b2c3d4e5-f6a7-8901-bcde-f12345678901', token: 'eyJhbGciOiJIUzI1NiJ9...', expires_at: '2024-04-05T00:00:00Z', created_at: '2024-03-05T14:00:00Z' },
    ],
  },
];

export const mockViews = [
  { name: 'active_users', schema: 'public', definition: "SELECT * FROM users WHERE is_active = true" },
  { name: 'order_summary', schema: 'public', definition: "SELECT o.id, u.email, o.total_amount, o.status FROM orders o JOIN users u ON o.user_id = u.id" },
  { name: 'product_inventory', schema: 'public', definition: "SELECT name, stock, price FROM products WHERE is_published = true ORDER BY stock ASC" },
];

export const mockFunctions = [
  { name: 'get_user_orders', schema: 'public', language: 'plpgsql', returnType: 'SETOF orders', args: 'user_uuid uuid' },
  { name: 'calculate_total', schema: 'public', language: 'plpgsql', returnType: 'decimal', args: 'order_uuid uuid' },
  { name: 'update_stock', schema: 'public', language: 'plpgsql', returnType: 'void', args: 'product_id integer, qty integer' },
];

export const mockTriggers = [
  { name: 'update_updated_at', table: 'users', event: 'BEFORE UPDATE', timing: 'FOR EACH ROW' },
  { name: 'update_stock_on_order', table: 'order_items', event: 'AFTER INSERT', timing: 'FOR EACH ROW' },
  { name: 'log_user_changes', table: 'users', event: 'AFTER UPDATE', timing: 'FOR EACH ROW' },
];

export const mockIndexes = [
  { name: 'idx_users_email', table: 'users', columns: ['email'], type: 'UNIQUE', size: '128 KB' },
  { name: 'idx_products_category', table: 'products', columns: ['category'], type: 'BTREE', size: '64 KB' },
  { name: 'idx_orders_user_id', table: 'orders', columns: ['user_id'], type: 'BTREE', size: '256 KB' },
  { name: 'idx_orders_status', table: 'orders', columns: ['status'], type: 'BTREE', size: '96 KB' },
  { name: 'idx_order_items_order', table: 'order_items', columns: ['order_id'], type: 'BTREE', size: '192 KB' },
];

export const mockQueryHistory = [
  { id: 1, query: "SELECT * FROM users WHERE role = 'admin';", executedAt: '2024-03-10T15:30:00Z', duration: '12ms', rows: 2, status: 'success' },
  { id: 2, query: "INSERT INTO products (name, price, category) VALUES ('USB Hub', 49.99, 'Accessories');", executedAt: '2024-03-10T15:25:00Z', duration: '5ms', rows: 1, status: 'success' },
  { id: 3, query: "UPDATE orders SET status = 'shipped' WHERE id = 'ord-002';", executedAt: '2024-03-10T15:20:00Z', duration: '8ms', rows: 1, status: 'success' },
  { id: 4, query: "SELECT o.*, u.email FROM orders o JOIN users u ON o.user_id = u.id WHERE o.status = 'pending';", executedAt: '2024-03-10T15:15:00Z', duration: '23ms', rows: 1, status: 'success' },
  { id: 5, query: "DELETE FROM sessions WHERE expires_at < NOW();", executedAt: '2024-03-10T15:10:00Z', duration: '15ms', rows: 45, status: 'success' },
  { id: 6, query: "SELECT COUNT(*) as total, status FROM orders GROUP BY status;", executedAt: '2024-03-10T15:05:00Z', duration: '18ms', rows: 4, status: 'success' },
  { id: 7, query: "ALTER TABLE products ADD COLUMN weight decimal(8,2);", executedAt: '2024-03-10T15:00:00Z', duration: '32ms', rows: 0, status: 'error', error: 'column "weight" already exists' },
  { id: 8, query: "CREATE INDEX idx_products_name ON products(name);", executedAt: '2024-03-10T14:55:00Z', duration: '145ms', rows: 0, status: 'success' },
];

export const mockActivityLogs = [
  { id: 1, type: 'query', query: "SELECT * FROM users LIMIT 50", user: 'john@example.com', timestamp: '2024-03-10T15:30:00Z', duration: '12ms', status: 'success' },
  { id: 2, type: 'insert', query: "INSERT INTO products ...", user: 'jane@example.com', timestamp: '2024-03-10T15:28:00Z', duration: '5ms', status: 'success' },
  { id: 3, type: 'update', query: "UPDATE orders SET status = 'shipped'", user: 'john@example.com', timestamp: '2024-03-10T15:25:00Z', duration: '8ms', status: 'success' },
  { id: 4, type: 'schema', query: "ALTER TABLE users ADD COLUMN phone varchar(20)", user: 'admin@example.com', timestamp: '2024-03-10T15:20:00Z', duration: '45ms', status: 'success' },
  { id: 5, type: 'delete', query: "DELETE FROM sessions WHERE expires_at < NOW()", user: 'system', timestamp: '2024-03-10T15:15:00Z', duration: '15ms', status: 'success' },
  { id: 6, type: 'query', query: "SELECT COUNT(*) FROM orders WHERE status = 'pending'", user: 'alice@example.com', timestamp: '2024-03-10T15:10:00Z', duration: '3ms', status: 'success' },
  { id: 7, type: 'error', query: "DROP TABLE important_data", user: 'bob@example.com', timestamp: '2024-03-10T15:05:00Z', duration: '1ms', status: 'error', error: 'permission denied' },
  { id: 8, type: 'connection', query: 'New connection established', user: 'frank@example.com', timestamp: '2024-03-10T15:00:00Z', duration: '—', status: 'info' },
  { id: 9, type: 'backup', query: 'Automatic backup completed', user: 'system', timestamp: '2024-03-10T14:00:00Z', duration: '12s', status: 'success' },
  { id: 10, type: 'query', query: "SELECT p.name, SUM(oi.quantity) FROM products p JOIN order_items oi ON p.id = oi.product_id GROUP BY p.name", user: 'diana@example.com', timestamp: '2024-03-10T13:45:00Z', duration: '67ms', status: 'success' },
];

export const mockConnections = [
  { id: 1, name: 'Production DB', dbType: 'postgresql', host: 'db.example.com', port: 5432, database: 'prod_db', username: 'admin', status: 'connected', color: '#3ecf8e' },
  { id: 2, name: 'Staging DB', dbType: 'postgresql', host: 'staging-db.example.com', port: 5432, database: 'staging_db', username: 'dev', status: 'connected', color: '#f59e0b' },
  { id: 3, name: 'Analytics MySQL', dbType: 'mysql', host: 'analytics.example.com', port: 3306, database: 'analytics', username: 'reader', status: 'disconnected', color: '#3b82f6' },
  { id: 4, name: 'Local SQLite', dbType: 'sqlite', host: 'localhost', port: 0, database: './local.db', username: '', status: 'disconnected', color: '#8b5cf6' },
];

export const mockDashboardStats = {
  totalTables: 6,
  totalRows: 14633,
  databaseSize: '12.4 MB',
  activeConnections: 2,
  recentQueries: 156,
  avgQueryTime: '18ms',
  uptime: '99.97%',
  storageUsed: '68%',
};

export const mockChartData = {
  queryActivity: [
    { time: '00:00', queries: 12 },
    { time: '02:00', queries: 5 },
    { time: '04:00', queries: 3 },
    { time: '06:00', queries: 8 },
    { time: '08:00', queries: 45 },
    { time: '10:00', queries: 78 },
    { time: '12:00', queries: 95 },
    { time: '14:00', queries: 110 },
    { time: '16:00', queries: 88 },
    { time: '18:00', queries: 65 },
    { time: '20:00', queries: 42 },
    { time: '22:00', queries: 25 },
  ],
  storageByTable: [
    { name: 'orders', size: 4.1 },
    { name: 'order_items', size: 3.2 },
    { name: 'users', size: 2.4 },
    { name: 'products', size: 1.8 },
    { name: 'sessions', size: 0.89 },
    { name: 'categories', size: 0.048 },
  ],
  queryTypes: [
    { type: 'SELECT', count: 1245, color: '#3ecf8e' },
    { type: 'INSERT', count: 356, color: '#3b82f6' },
    { type: 'UPDATE', count: 234, color: '#f59e0b' },
    { type: 'DELETE', count: 89, color: '#ef4444' },
  ],
};

export const mockStorageBuckets = [
  { name: 'avatars', files: 1247, size: '456 MB', isPublic: true },
  { name: 'documents', files: 3421, size: '1.2 GB', isPublic: false },
  { name: 'images', files: 8901, size: '3.4 GB', isPublic: true },
  { name: 'backups', files: 12, size: '890 MB', isPublic: false },
];

export const mockStorageFiles = [
  { name: 'profile_001.jpg', bucket: 'avatars', size: '245 KB', type: 'image/jpeg', lastModified: '2024-03-10T15:00:00Z' },
  { name: 'profile_002.png', bucket: 'avatars', size: '180 KB', type: 'image/png', lastModified: '2024-03-09T12:00:00Z' },
  { name: 'report_q1.pdf', bucket: 'documents', size: '2.4 MB', type: 'application/pdf', lastModified: '2024-03-08T10:00:00Z' },
  { name: 'invoice_001.pdf', bucket: 'documents', size: '156 KB', type: 'application/pdf', lastModified: '2024-03-07T14:00:00Z' },
  { name: 'banner.jpg', bucket: 'images', size: '1.2 MB', type: 'image/jpeg', lastModified: '2024-03-06T09:00:00Z' },
  { name: 'logo.svg', bucket: 'images', size: '12 KB', type: 'image/svg+xml', lastModified: '2024-03-05T11:00:00Z' },
];

export const mockAuthUsers = [
  { id: 'a1b2c3d4', email: 'john@example.com', provider: 'google', lastSignIn: '2024-03-10T15:00:00Z', createdAt: '2024-01-15T08:30:00Z', status: 'active' },
  { id: 'b2c3d4e5', email: 'jane@example.com', provider: 'email', lastSignIn: '2024-03-09T12:00:00Z', createdAt: '2024-01-20T10:15:00Z', status: 'active' },
  { id: 'c3d4e5f6', email: 'bob@example.com', provider: 'github', lastSignIn: '2024-02-15T11:30:00Z', createdAt: '2024-02-01T16:00:00Z', status: 'banned' },
  { id: 'd4e5f6a7', email: 'alice@example.com', provider: 'google', lastSignIn: '2024-03-05T16:10:00Z', createdAt: '2024-02-10T09:20:00Z', status: 'active' },
  { id: 'e5f6a7b8', email: 'charlie@example.com', provider: 'email', lastSignIn: '2024-03-08T08:55:00Z', createdAt: '2024-02-15T13:45:00Z', status: 'active' },
];

export const dbTypes = [
  { value: 'postgresql', label: 'PostgreSQL', icon: '🐘', defaultPort: 5432 },
  { value: 'mysql', label: 'MySQL', icon: '🐬', defaultPort: 3306 },
  { value: 'sqlite', label: 'SQLite', icon: '📁', defaultPort: 0 },
  { value: 'mongodb', label: 'MongoDB', icon: '🍃', defaultPort: 27017 },
];

export const columnTypes = [
  'uuid', 'serial', 'bigserial', 'integer', 'bigint', 'smallint',
  'text', 'varchar(255)', 'varchar(100)', 'varchar(50)',
  'boolean', 'decimal(10,2)', 'decimal(8,2)', 'float', 'double precision',
  'timestamptz', 'timestamp', 'date', 'time',
  'jsonb', 'json', 'bytea', 'inet', 'cidr',
];

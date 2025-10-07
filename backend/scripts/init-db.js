require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Store = require('../models/Store');
const StoreStatus = require('../models/StoreStatus');

const initDB = async () => {
    try {
        console.log('🔄 Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ Connected to MongoDB\n');

        // Clear existing data (optional - comment out if you want to keep existing data)
        console.log('🗑️  Clearing existing data...');
        await User.deleteMany({});
        await Store.deleteMany({});
        await StoreStatus.deleteMany({});
        console.log('✅ Existing data cleared\n');

        // Create admin user
        console.log('👤 Creating admin user...');
        const adminUser = await User.create({
            username: 'admin',
            email: 'admin@store.com',
            password: 'admin123',
            role: 'admin'
        });
        console.log('✅ Admin user created');
        console.log(`   Username: admin`);
        console.log(`   Password: admin123\n`);

        // Create viewer user
        console.log('👤 Creating viewer user...');
        const viewerUser = await User.create({
            username: 'viewer',
            email: 'viewer@store.com',
            password: 'viewer123',
            role: 'viewer'
        });
        console.log('✅ Viewer user created');
        console.log(`   Username: viewer`);
        console.log(`   Password: viewer123\n`);

        // Sample stores data
        const stores = [
            {
                storeId: 'STORE001',
                storeName: 'Downtown Manhattan Store',
                location: 'New York',
                locale: 'en-US',
                environment: 'production',
                isActive: true,
                createdBy: adminUser._id,
                updatedBy: adminUser._id
            },
            {
                storeId: 'STORE002',
                storeName: 'Sunset Boulevard Store',
                location: 'Los Angeles',
                locale: 'en-US',
                environment: 'production',
                isActive: true,
                createdBy: adminUser._id,
                updatedBy: adminUser._id
            },
            {
                storeId: 'STORE003',
                storeName: 'Downtown Chicago Store',
                location: 'Chicago',
                locale: 'en-US',
                environment: 'staging',
                isActive: true,
                createdBy: adminUser._id,
                updatedBy: adminUser._id
            },
            {
                storeId: 'STORE004',
                storeName: 'Market Street Store',
                location: 'San Francisco',
                locale: 'en-US',
                environment: 'production',
                isActive: true,
                createdBy: adminUser._id,
                updatedBy: adminUser._id
            },
            {
                storeId: 'STORE005',
                storeName: 'South Beach Store',
                location: 'Miami',
                locale: 'en-US',
                environment: 'production',
                isActive: false,
                createdBy: adminUser._id,
                updatedBy: adminUser._id
            },
            {
                storeId: 'STORE006',
                storeName: 'Pike Place Store',
                location: 'Seattle',
                locale: 'en-US',
                environment: 'development',
                isActive: true,
                createdBy: adminUser._id,
                updatedBy: adminUser._id
            },
            {
                storeId: 'STORE007',
                storeName: 'Sixth Street Store',
                location: 'Austin',
                locale: 'en-US',
                environment: 'staging',
                isActive: true,
                createdBy: adminUser._id,
                updatedBy: adminUser._id
            },
            {
                storeId: 'STORE008',
                storeName: 'Faneuil Hall Store',
                location: 'Boston',
                locale: 'en-US',
                environment: 'production',
                isActive: true,
                createdBy: adminUser._id,
                updatedBy: adminUser._id
            }
        ];

        console.log('🏪 Creating stores...');
        const createdStores = await Store.insertMany(stores);
        console.log(`✅ ${createdStores.length} stores created\n`);

        // Create status for each store
        console.log('📊 Creating store statuses...');
        const statuses = ['online', 'offline', 'maintenance', 'error'];

        for (const store of createdStores) {
            const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
            const registerCount = Math.floor(Math.random() * 10) + 1;
            const activeRegisters = randomStatus === 'online'
                ? Math.floor(Math.random() * registerCount)
                : 0;

            await StoreStatus.create({
                storeId: store.storeId,
                status: randomStatus,
                registerCount,
                activeRegisters,
                lastHeartbeat: new Date(),
                details: {
                    version: '1.0.0',
                    lastUpdate: new Date().toISOString(),
                    region: store.location
                },
                errorMessage: randomStatus === 'error' ? 'Connection timeout' : undefined
            });
        }
        console.log(`✅ ${createdStores.length} store statuses created\n`);

        console.log('🎉 Database initialization complete!\n');
        console.log('📝 Summary:');
        console.log(`   Users: 2 (1 admin, 1 viewer)`);
        console.log(`   Stores: ${createdStores.length}`);
        console.log(`   Statuses: ${createdStores.length}\n`);

        await mongoose.connection.close();
        console.log('✅ Database connection closed');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error initializing database:', error);
        process.exit(1);
    }
};

initDB();
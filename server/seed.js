const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Transaction = require('./models/Transaction');

dotenv.config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected...');

        // Clear existing data (optional, but good for a clean slate demo)
        // Commenting out to avoid accidental data loss if user had real data, 
        // but for this specific request, checking if user exists is safer.

        const email = 'demo@bellcorp.com';
        const password = 'password123';
        const username = 'Demo User';

        let user = await User.findOne({ email });

        if (user) {
            console.log('Demo user already exists. Resetting data for this user...');
            // Optional: remove only THIS user's transactions
            await Transaction.deleteMany({ user: user.id });
            // We could remove the user too, but let's just keep the user ID
        } else {
            console.log('Creating demo user...');
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            user = new User({
                username,
                email,
                password: hashedPassword
            });
            await user.save();
        }

        const userId = user.id;

        const transactions = [
            {
                user: userId,
                title: 'Grocery Shopping',
                amount: 156.40,
                category: 'Food',
                date: new Date(new Date().setDate(new Date().getDate() - 1)), // Yesterday
                notes: 'Weekly groceries from Whole Foods'
            },
            {
                user: userId,
                title: 'Monthly Rent',
                amount: 1200.00,
                category: 'Rent',
                date: new Date(new Date().setDate(new Date().getDate() - 5)),
                notes: 'March Rent'
            },
            {
                user: userId,
                title: 'Netflix Subscription',
                amount: 15.99,
                category: 'Entertainment',
                date: new Date(new Date().setDate(new Date().getDate() - 3)),
                notes: 'Premium Plan'
            },
            {
                user: userId,
                title: 'Uber Ride',
                amount: 24.50,
                category: 'Transport',
                date: new Date(new Date().setDate(new Date().getDate() - 2)),
                notes: 'Trip to downtown'
            },
            {
                user: userId,
                title: 'Electric Bill',
                amount: 85.20,
                category: 'Utilities',
                date: new Date(new Date().setDate(new Date().getDate() - 10)),
                notes: 'Winter heating cost'
            },
            {
                user: userId,
                title: 'Pharmacy',
                amount: 45.00,
                category: 'Healthcare',
                date: new Date(new Date().setDate(new Date().getDate() - 4)),
                notes: 'Prescription refill'
            },
            {
                user: userId,
                title: 'Cinema Tickets',
                amount: 32.00,
                category: 'Entertainment',
                date: new Date(new Date().setDate(new Date().getDate() - 1)),
                notes: 'Dune: Part Two'
            }
        ];

        await Transaction.insertMany(transactions);
        console.log('Sample transactions added!');

        console.log('-----------------------------------');
        console.log('Login Credentials:');
        console.log(`Email: ${email}`);
        console.log(`Password: ${password}`);
        console.log('-----------------------------------');

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedData();

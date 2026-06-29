import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    mongoose.set('strictQuery', false)

    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4,
    })

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`)

    mongoose.connection.on('disconnected', () => {
      console.log('⚠️  MongoDB disconnected — retrying...')
    })

    mongoose.connection.on('reconnected', () => {
      console.log('✅ MongoDB reconnected')
    })

    mongoose.connection.on('error', (err) => {
      console.error(`❌ MongoDB runtime error: ${err.message}`)
    })

  } catch (error) {
    if (error.name === 'MongoServerSelectionError') {
      console.error('❌ Cannot reach MongoDB Atlas. Possible reasons:')
      console.error('   1. Your IP is not whitelisted in Atlas Network Access')
      console.error('   2. Wrong connection string in .env')
      console.error('   3. No internet connection')
      console.error(`   Error: ${error.message}`)
    } else if (error.name === 'MongoParseError') {
      console.error('❌ Invalid MongoDB connection string in .env')
      console.error(`   Error: ${error.message}`)
    } else if (error.code === 'ECONNREFUSED') {
      console.error('❌ Connection refused — check your network or Atlas IP whitelist')
    } else if (error.code === 'ENOTFOUND') {
      console.error('❌ DNS not found — check your internet connection')
    } else {
      console.error(`❌ MongoDB Error: ${error.message}`)
    }
    process.exit(1)
  }
}

export default connectDB
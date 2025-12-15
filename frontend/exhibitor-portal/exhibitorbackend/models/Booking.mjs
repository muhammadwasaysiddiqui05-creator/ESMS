// // backend/models/Booking.js
// import mongoose from 'mongoose';

// const bookingSchema = new mongoose.Schema({
//   eventName: { type: String, required: true },
//   eventType: { type: String, default: 'exhibition' },
//   description: String,
//   expectedAudience: String,
//   preferredDate: { type: String, required: true },
//   alternateDate: String,
//   startTime: String,
//   endTime: String,
//   venueType: { type: String, default: 'indoor' },
//   venueAddress: String,
//   venueRequired: { type: Boolean, default: false },
//   boothCount: { type: Number, default: 0 },
//   boothSize: { type: String, default: '3x3' },
//   electricityRequired: { type: Boolean, default: false },
//   tables: { type: Number, default: 0 },
//   chairs: { type: Number, default: 0 },
//   budgetRange: { type: String, default: 'standard' },
//   paymentPreference: { type: String, default: 'online' },
//   logoPlacement: { type: Boolean, default: false },
//   digitalPromotion: { type: Boolean, default: false },
//   organizerName: { type: String, required: true },
//   organization: String,
//   email: { type: String, required: true },
//   phone: String,
//   additionalRequests: String
// }, { timestamps: true });

// const Booking = mongoose.model('Booking', bookingSchema);
// export default Booking;


import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({

    eventName: { type: String, required: true },
    eventType: { type: String, default: 'exhibition' },
    description: String,
    expectedAudience: String,

    preferredDate: { type: String, required: true },
    alternateDate: String,
    startTime: String,
    endTime: String,

    venueType: { type: String, default: 'indoor' },
    venueAddress: String,
    venueRequired: { type: Boolean, default: false },

    boothCount: { type: Number, default: 0 },
    boothSize: { type: String, default: '3x3' },
    electricityRequired: { type: Boolean, default: false },

    tables: { type: Number, default: 0 },
    chairs: { type: Number, default: 0 },

    budgetRange: { type: String, default: 'standard' },
    paymentPreference: { type: String, default: 'online' },
    logoPlacement: { type: Boolean, default: false },
    digitalPromotion: { type: Boolean, default: false },

    organizerName: { type: String, required: true },
    organization: String,
    email: { type: String, required: true },
    phone: String,
    additionalRequests: String,


    /* ------------------------------------
       Booth Integration (Auto-fill fields)
    --------------------------------------*/
    boothId: { type: mongoose.Schema.Types.ObjectId, ref: 'Booth' },
    boothNumber: String,
    boothLocation: String,
    boothSizeSelected: String, // booth ka actual size (DB se)

    /* ------------------------------------
       Booking Flow
    --------------------------------------*/
    requestDate: { type: Date, default: Date.now },   // auto-set
    status: { 
        type: String, 
        enum: ['pending', 'approved', 'rejected'], 
        default: 'pending' 
    }

}, { timestamps: true });

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;

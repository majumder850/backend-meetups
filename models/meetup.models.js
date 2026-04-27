const mongoose = require("mongoose");

const meetupSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: ["Online", "Offline"],
      required: true,
    },

    date: {
      type: Date,
      required: true,
    },

    imageUrl: {
      type: String,
      required: true,
    },

    tags: [
      {
        type: String,
      },
    ],

    speakers: [
      {
        name: {
          type: String,
          required: true,
        },
        bio: {
          type: String,
        },
        topic: {
          type: String,
          required: true,
        },
        sessionTime: {
          type: String,
          required: true,
        },
      },
    ],

    venue: {
      name: {
        type: String,
      },
      address: {
        type: String,
      },
      city: {
        type: String,
      },
      onlineLink: {
        type: String,
      },
    },

    pricing: {
      isFree: {
        type: Boolean,
        default: true,
      },
      amount: {
        type: Number,
        default: 0,
      },
      currency: {
        type: String,
        default: "INR",
      },
    },

    additionalInfo: {
      dressCode: {
        type: String,
      },
      ageRestriction: {
        type: String,
      },
      otherNotes: {
        type: String,
      },
    },
  },
  { timestamps: true },
);

const Meetup = mongoose.model("Meetup", meetupSchema);

module.exports = Meetup;

const express = require("express");
const app = express();
const Meetup = require("./models/meetup.models");
const { initializeDatabase } = require("./db/db.connect");

initializeDatabase();

app.use(express.json());

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

// Create a new meetup
app.post("/meetups", async (req, res) => {
  try {
    const meetupData = req.body;

    const newMeetup = new Meetup(meetupData);
    const savedMeetup = await newMeetup.save();

    res.status(201).json({
      message: "Meetup created successfully",
      data: savedMeetup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Internal Server Error",
    });
  }
});

// Get all meetups
app.get("/meetups", async (req, res) => {
  try {
    const meetups = await Meetup.find();

    res.status(200).json({
      message: "Meetups fetched successfully",
      data: meetups,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to fetch meetups",
    });
  }
});

// Get meetups by type (Online/Offline)
app.get("/meetups/type/:type", async (req, res) => {
  try {
    const eventType = req.params.type;
    const meetups = await Meetup.find({ type: eventType });

    if (meetups.length === 0) {
      return res.status(404).json({
        error: "No meetups found for this type",
      });
    }

    res.status(200).json({
      message: "Meetups fetched successfully",
      data: meetups,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to fetch meetups",
    });
  }
});

// Get meetup by title
app.get("/meetups/title/:title", async (req, res) => {
  try {
    const meetupTitle = req.params.title;
    const meetup = await Meetup.findOne({ title: meetupTitle });

    if (!meetup) {
      return res.status(404).json({
        error: "Meetup not found",
      });
    }

    res.status(200).json({
      message: "Meetup fetched successfully",
      data: meetup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to fetch meetup",
    });
  }
});

// Search meetups by title or tags
app.get("/meetups/search/:query", async (req, res) => {
  try {
    const searchQuery = req.params.query;
    const meetups = await Meetup.find({
      $or: [
        { title: { $regex: searchQuery, $options: "i" } },
        { tags: { $regex: searchQuery, $options: "i" } },
      ],
    });

    if (meetups.length === 0) {
      return res.status(404).json({
        error: "No meetups found",
      });
    }

    res.status(200).json({
      message: "Meetups fetched successfully",
      data: meetups,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to search meetups",
    });
  }
});

// Get meetup by ID (for event details page)
app.get("/meetups/:id", async (req, res) => {
  try {
    const meetupId = req.params.id;
    const meetup = await Meetup.findById(meetupId);

    if (!meetup) {
      return res.status(404).json({
        error: "Meetup not found",
      });
    }

    res.status(200).json({
      message: "Meetup fetched successfully",
      data: meetup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to fetch meetup",
    });
  }
});

// Update a meetup by ID
app.put("/meetups/:id", async (req, res) => {
  try {
    const meetupId = req.params.id;
    const updatedMeetup = await Meetup.findByIdAndUpdate(meetupId, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedMeetup) {
      return res.status(404).json({
        error: "Meetup not found",
      });
    }

    res.status(200).json({
      message: "Meetup updated successfully",
      data: updatedMeetup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to update meetup",
    });
  }
});

// Delete a meetup by ID
app.delete("/meetups/:id", async (req, res) => {
  try {
    const meetupId = req.params.id;
    const deletedMeetup = await Meetup.findByIdAndDelete(meetupId);

    if (!deletedMeetup) {
      return res.status(404).json({
        error: "Meetup not found",
      });
    }

    res.status(200).json({
      message: "Meetup deleted successfully",
      data: deletedMeetup,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Failed to delete meetup",
    });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

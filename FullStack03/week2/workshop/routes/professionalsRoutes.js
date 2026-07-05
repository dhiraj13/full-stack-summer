const express = require("express");
const router = express.Router();

const Professional = require("../models/Professional");

router.get("/", async (req, res) => {
  try {
    const professionals = await Professional.find();
    res.status(200).json(professionals);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving professionals", error });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const professionalId = req.params.id;
    const professional = await Professional.findById(professionalId);

    if (!professional) {
      return res.status(404).json({ message: "Professional not found" });
    }

    res.status(200).json(professional);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving professional", error });
  }
});

router.post("/", async (req, res) => {
  try {
    const newProfession = req.body;
    const newProfessional = new Professional(newProfession);
    const savedProfessional = await newProfessional.save();
    res.status(201).json(savedProfessional);
  } catch (error) {
    res.status(500).json({ message: "Error creating professional", error });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const newProfession = req.body;
    const professionalId = req.params.id;
    const professional = await Professional.findByIdAndUpdate(
      professionalId,
      newProfession,
      { new: true },
    );

    if (!professional) {
      return res.status(404).json({ message: "Professional not found" });
    }

    res.status(200).json(professional);
  } catch (error) {
    res.status(500).json({ message: "Error updating professional", error });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const professionalId = req.params.id;
    const professional = await Professional.findByIdAndDelete(professionalId);

    if (!professional) {
      return res.status(404).json({ message: "Professional not found" });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ message: "Error deleting professional", error });
  }
});

module.exports = router;

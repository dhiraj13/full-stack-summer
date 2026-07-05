const express = require("express");
const router = express.Router();
const professionals = require("../data/professionals");

router.get("/", (req, res) => {
  res.status(200).json(professionals);
});

router.get("/:id", (req, res) => {
  const professionalId = parseInt(req.params.id);
  const professional = professionals.find((p) => p.id === professionalId);

  if (!professional) {
    return res.status(404).json({ message: "Professional not found" });
  }

  res.status(200).json(professional);
});

router.post("/", (req, res) => {
  const { name, profession } = req.body;
  const newProfessional = {
    id: professionals.length + 1,
    name,
    profession,
  };

  professionals.push(newProfessional);
  res.status(201).json(newProfessional);
});

router.put("/:id", (req, res) => {
  const { name, profession } = req.body;
  const professionalId = parseInt(req.params.id);
  const professional = professionals.find((p) => p.id === professionalId);

  if (!professional) {
    return res.status(404).json({ message: "Professional not found" });
  }

  if (name) professional.name = name;
  if (profession) professional.profession = profession;

  res.status(200).json(professional);
});

router.delete("/:id", (req, res) => {
  const professionalId = parseInt(req.params.id);
  const professionalIndex = professionals.findIndex((p) => p.id === professionalId);

  if (professionalIndex === -1) {
    return res.status(404).json({ message: "Professional not found" });
  }

  professionals.splice(professionalIndex, 1);
  res.status(204).send();
});

module.exports = router;
const mongoose = require("mongoose");

const AuditLogSchema = new mongoose.Schema({}, { timestamps: true });

module.exports = mongoose.model("AuditLog", AuditLogSchema);

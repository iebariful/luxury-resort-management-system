/**
 * @name Hotel Room Booking System
 * @author Md. Ariful Islam
 * @description Hotel Room Booking and Management System Software ~ Developed By Md. Ariful Islam
 * @copyright ©2026 ― Md. Ariful Islam. All rights reserved.
 * @version v0.0.1
 *
 */

const { successResponse, errorResponse } = require("../configs/app.response");

function defaultController(_req, res) {
  try {
    res
      .status(200)
      .json(
        successResponse(
          0,
          "SUCCESS",
          "Welcome to Hotel Room Booking System ~ Backed",
        ),
      );
  } catch (error) {
    res.status(500).json(errorResponse(2, "SERVER SIDE ERROR", error));
  }
}

module.exports = defaultController;

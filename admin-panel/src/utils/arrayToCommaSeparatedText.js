/**
 * @name Hotel Room Booking System
 * @author Md. Ariful Islam
 * @description Hotel Room Booking and Management System Software ~ Developed By Md. Ariful Islam
 * @copyright ©2026 ― Md. Ariful Islam. All rights reserved.
 * @version v0.0.1
 *
 */

function arrayToCommaSeparatedText(array) {
  return array?.length > 0
    ? array
        .map((item) => item)
        .join(', ')
        .toString()
    : 'N/A';
}

export default arrayToCommaSeparatedText;

/**
 * @name Hotel Room Booking System
 * @author Md. Ariful Islam
 * @description Hotel Room Booking and Management System Software ~ Developed By Md. Ariful Islam
 * @copyright ©2026 ― Md. Ariful Islam. All rights reserved.
 * @version v0.0.1
 *
 */

import { notification } from 'antd';

const notificationWithIcon = (type, title, msg) => {
  notification[type]({
    message: title,
    description: msg,
  });
};

export default notificationWithIcon;

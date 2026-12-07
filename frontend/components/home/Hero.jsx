/**
 * @name Hotel Room Booking System
 * @author Md. Ariful Islam
 * @description Hotel Room Booking and Management System Software ~ Developed By Md. Ariful Islam
 * @copyright ©2026 ― Md. Ariful Islam. All rights reserved.
 * @version v0.0.1
 *
 */

import React from 'react';

function Hero({ children, hero }) {
  return <section className={hero}>{children}</section>;
}

Hero.defaultProps = {
  hero: 'defaultHero',
};

export default Hero;
